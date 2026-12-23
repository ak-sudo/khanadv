import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import request from 'supertest';
import { io as ioClient } from 'socket.io-client';
import { AuditLog } from '../src/models/AuditLog.js';
import { Enquiry } from '../src/models/Enquiry.js';
import { Session } from '../src/models/Session.js';
import { login, ORIGIN, PASSWORD, setup, teardown, validEnquiry } from './helpers.js';

let ctx;
before(async () => {
  ctx = await setup();
});
after(async () => {
  await teardown(ctx);
});

const post = (body) => request(ctx.app).post('/api/enquiries').set('Origin', ORIGIN).send(body);

describe('health', () => {
  test('reports status without infrastructure detail', async () => {
    const res = await request(ctx.app).get('/api/health');
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, { ok: true, data: { status: 'ok' } });
    assert.equal(res.headers['x-powered-by'], undefined);
    assert.ok(res.headers['x-request-id']);
  });
});

describe('public enquiries', () => {
  test('valid enquiry is persisted and gets a generic response', async () => {
    const res = await post(validEnquiry({ name: 'Persisted Person' }));
    assert.equal(res.status, 201);
    assert.equal(res.body.ok, true);
    assert.match(res.body.data.message, /received/);
    assert.equal(JSON.stringify(res.body).includes('_id'), false, 'no internal ids leak');
    const doc = await Enquiry.findOne({ name: 'Persisted Person' });
    assert.ok(doc);
    assert.equal(doc.status, 'new');
    assert.match(doc.reference, /^ENQ-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
    assert.ok(doc.consentAt instanceof Date);
  });

  test('invalid input returns field errors', async () => {
    const res = await post(validEnquiry({ phone: 'abc', message: 'short', consent: false }));
    assert.equal(res.status, 400);
    assert.equal(res.body.error.code, 'validation_failed');
    assert.ok(res.body.error.fields.phone);
    assert.ok(res.body.error.fields.message);
    assert.ok(res.body.error.fields.consent);
  });

  test('email is required when email is the preferred contact', async () => {
    const res = await post(validEnquiry({ email: '', preferredContact: 'email' }));
    assert.equal(res.status, 400);
    assert.ok(res.body.error.fields.email);
  });

  test('rejects MongoDB operators and unknown fields', async () => {
    const injected = await post(validEnquiry({ name: { $gt: '' } }));
    assert.equal(injected.status, 400);
    const extra = await post(validEnquiry({ status: 'closed' }));
    assert.equal(extra.status, 400);
  });

  test('rejects malformed JSON and oversized bodies', async () => {
    const bad = await request(ctx.app).post('/api/enquiries').set('Content-Type', 'application/json').send('{"name":');
    assert.equal(bad.status, 400);
    assert.equal(bad.body.error.code, 'invalid_json');
    const big = await post(validEnquiry({ message: 'x'.repeat(20_000) }));
    assert.equal(big.status, 413);
  });

  test('honeypot submissions get a success response but are not stored', async () => {
    const res = await post(validEnquiry({ name: 'Honeypot Bot', website: 'http://spam.example' }));
    assert.equal(res.status, 201);
    assert.equal(await Enquiry.countDocuments({ name: 'Honeypot Bot' }), 0);
  });

  test('implausibly fast submissions are stored as spam', async () => {
    const res = await post(validEnquiry({ name: 'Fast Bot', startedAt: Date.now() - 500, message: 'Fast submission message for testing purposes.' }));
    assert.equal(res.status, 201);
    const doc = await Enquiry.findOne({ name: 'Fast Bot' });
    assert.equal(doc.status, 'spam');
  });

  test('duplicate submissions are stored once', async () => {
    const body = validEnquiry({ name: 'Double Click', submissionId: 'abcdef12-3456-7890-abcd-ef1234567890', message: 'Duplicate check message with enough length.' });
    await post(body);
    await post(body);
    await post({ ...body, submissionId: 'ffffffff-3456-7890-abcd-ef1234567890' });
    assert.equal(await Enquiry.countDocuments({ name: 'Double Click' }), 1);
  });

  test('cross-site browser posts are rejected', async () => {
    const res = await request(ctx.app).post('/api/enquiries').set('Origin', 'https://evil.example').send(validEnquiry());
    assert.equal(res.status, 403);
  });
});

describe('authentication', () => {
  test('admin APIs require a session', async () => {
    for (const path of ['/api/admin/enquiries', '/api/admin/stats', '/api/admin/audit-logs', '/api/auth/me']) {
      const res = await request(ctx.app).get(path);
      assert.equal(res.status, 401, path);
    }
    const forged = await request(ctx.app).get('/api/admin/enquiries').set('Cookie', `lf_sid=${'a'.repeat(43)}`);
    assert.equal(forged.status, 401);
  });

  test('session status reports signed-out without a 401', async () => {
    const res = await request(ctx.app).get('/api/auth/session');
    assert.equal(res.status, 200);
    assert.deepEqual(res.body.data, { user: null });
    const s = await login(ctx.app);
    const signedIn = await request(ctx.app).get('/api/auth/session').set('Cookie', s.cookie);
    assert.equal(signedIn.body.data.user.email, 'admin@example.test');
    assert.equal(signedIn.body.data.csrfToken, s.csrf);
  });

  test('wrong passwords get a generic error', async () => {
    const wrong = await request(ctx.app).post('/api/auth/login').send({ email: 'admin@example.test', password: 'nope-nope-nope' });
    const unknown = await request(ctx.app).post('/api/auth/login').send({ email: 'nobody@example.test', password: 'nope-nope-nope' });
    assert.equal(wrong.status, 401);
    assert.equal(unknown.status, 401);
    assert.equal(wrong.body.error.message, unknown.body.error.message);
  });

  test('login sets a hardened cookie and stores only a token hash', async () => {
    const res = await request(ctx.app).post('/api/auth/login').send({ email: 'staff@example.test', password: PASSWORD });
    assert.equal(res.status, 200);
    const setCookie = res.headers['set-cookie'][0];
    assert.match(setCookie, /HttpOnly/);
    assert.match(setCookie, /SameSite=Strict/);
    const token = setCookie.split(';')[0].split('=')[1];
    assert.equal(await Session.countDocuments({ tokenHash: token }), 0, 'raw token is not stored');
    assert.equal(JSON.stringify(res.body).includes('passwordHash'), false);
  });

  test('session rotates on login and logout invalidates it', async () => {
    const first = await login(ctx.app);
    const relogin = await request(ctx.app).post('/api/auth/login').set('Cookie', first.cookie).send({ email: 'admin@example.test', password: PASSWORD });
    assert.equal(relogin.status, 200);
    const reused = await request(ctx.app).get('/api/auth/me').set('Cookie', first.cookie);
    assert.equal(reused.status, 401, 'old session id is discarded after login');

    const s = await login(ctx.app);
    assert.equal((await request(ctx.app).get('/api/auth/me').set('Cookie', s.cookie)).status, 200);
    const noCsrf = await request(ctx.app).post('/api/auth/logout').set('Cookie', s.cookie);
    assert.equal(noCsrf.status, 403);
    const out = await request(ctx.app).post('/api/auth/logout').set('Cookie', s.cookie).set('X-CSRF-Token', s.csrf);
    assert.equal(out.status, 200);
    assert.equal((await request(ctx.app).get('/api/auth/me').set('Cookie', s.cookie)).status, 401);
  });
});

describe('admin enquiry management', () => {
  test('lists, filters, searches and paginates', async () => {
    const s = await login(ctx.app);
    const all = await request(ctx.app).get('/api/admin/enquiries?pageSize=2').set('Cookie', s.cookie);
    assert.equal(all.status, 200);
    assert.equal(all.body.data.items.length, 2);
    assert.ok(all.body.data.total >= 3);
    assert.equal(all.body.data.items[0].message, undefined, 'list omits full message');

    const spam = await request(ctx.app).get('/api/admin/enquiries?status=spam').set('Cookie', s.cookie);
    assert.ok(spam.body.data.items.every((i) => i.status === 'spam'));

    const search = await request(ctx.app).get('/api/admin/enquiries?q=persisted').set('Cookie', s.cookie);
    assert.equal(search.body.data.items[0].name, 'Persisted Person');

    const ref = search.body.data.items[0].reference;
    const byRef = await request(ctx.app).get(`/api/admin/enquiries?q=${ref}`).set('Cookie', s.cookie);
    assert.equal(byRef.body.data.total, 1);

    const regexAttack = await request(ctx.app).get('/api/admin/enquiries?q=.*').set('Cookie', s.cookie);
    assert.equal(regexAttack.body.data.total, 0, 'search input is escaped');

    const operator = await request(ctx.app).get('/api/admin/enquiries?status[$ne]=new').set('Cookie', s.cookie);
    assert.equal(operator.status, 400);

    const stats = await request(ctx.app).get('/api/admin/stats').set('Cookie', s.cookie);
    assert.ok(stats.body.data.total >= 3);
  });

  test('status updates need CSRF, are allowlisted and audited', async () => {
    const s = await login(ctx.app, 'staff@example.test');
    const doc = await Enquiry.findOne({ name: 'Persisted Person' });

    const noToken = await request(ctx.app).patch(`/api/admin/enquiries/${doc.id}`).set('Cookie', s.cookie).send({ status: 'contacted' });
    assert.equal(noToken.status, 403);

    const extra = await request(ctx.app)
      .patch(`/api/admin/enquiries/${doc.id}`)
      .set('Cookie', s.cookie)
      .set('X-CSRF-Token', s.csrf)
      .send({ status: 'contacted', name: 'Changed' });
    assert.equal(extra.status, 400);

    const ok = await request(ctx.app).patch(`/api/admin/enquiries/${doc.id}`).set('Cookie', s.cookie).set('X-CSRF-Token', s.csrf).send({ status: 'contacted' });
    assert.equal(ok.status, 200);
    assert.equal((await Enquiry.findById(doc.id)).status, 'contacted');
    const log = await AuditLog.findOne({ action: 'enquiry.status_changed', targetId: doc._id });
    assert.deepEqual(log.meta, { from: 'new', to: 'contacted' });
  });

  test('notes and detail view', async () => {
    const s = await login(ctx.app);
    const doc = await Enquiry.findOne({ name: 'Persisted Person' });
    const note = await request(ctx.app)
      .post(`/api/admin/enquiries/${doc.id}/notes`)
      .set('Cookie', s.cookie)
      .set('X-CSRF-Token', s.csrf)
      .send({ body: '<script>alert(1)</script> Called back.' });
    assert.equal(note.status, 201);
    const detail = await request(ctx.app).get(`/api/admin/enquiries/${doc.id}`).set('Cookie', s.cookie);
    assert.equal(detail.status, 200);
    assert.equal(detail.body.data.enquiry.name, 'Persisted Person');
    assert.equal(detail.body.data.notes.length, 1);
    assert.ok(detail.body.data.activity.length >= 2);
    assert.equal(detail.body.data.enquiry.dedupeHash, undefined);
  });

  test('validates ids and handles missing records', async () => {
    const s = await login(ctx.app);
    assert.equal((await request(ctx.app).get('/api/admin/enquiries/not-an-id').set('Cookie', s.cookie)).status, 400);
    assert.equal((await request(ctx.app).get('/api/admin/enquiries/0123456789abcdef01234567').set('Cookie', s.cookie)).status, 404);
  });

  test('staff cannot read audit logs; admins can', async () => {
    const staff = await login(ctx.app, 'staff@example.test');
    assert.equal((await request(ctx.app).get('/api/admin/audit-logs').set('Cookie', staff.cookie)).status, 403);
    const admin = await login(ctx.app);
    const res = await request(ctx.app).get('/api/admin/audit-logs').set('Cookie', admin.cookie);
    assert.equal(res.status, 200);
    assert.ok(res.body.data.items.length > 0);
  });
});

describe('real-time notifications', () => {
  const connect = (headers) =>
    new Promise((resolve, reject) => {
      const socket = ioClient(ctx.url, { transports: ['websocket'], extraHeaders: headers, reconnection: false });
      socket.on('connect', () => resolve(socket));
      socket.on('connect_error', (err) => {
        socket.close();
        reject(err);
      });
    });

  test('unauthenticated sockets are refused', async () => {
    await assert.rejects(connect({}), /unauthorized/);
    await assert.rejects(connect({ Cookie: `lf_sid=${'b'.repeat(43)}` }), /unauthorized/);
  });

  test('authenticated staff receive new enquiries; logout disconnects', async () => {
    const s = await login(ctx.app, 'staff@example.test');
    const socket = await connect({ Cookie: s.cookie, Origin: ORIGIN });
    const received = new Promise((resolve) => socket.once('enquiry:new', resolve));
    await post(validEnquiry({ name: 'Realtime Person', message: 'A realtime notification test message.' }));
    const event = await received;
    assert.equal(event.name, 'Realtime Person');
    assert.equal(event.category, 'customs');
    assert.equal(event.message, undefined, 'socket payload omits message body');

    const closed = new Promise((resolve) => socket.once('disconnect', resolve));
    await request(ctx.app).post('/api/auth/logout').set('Cookie', s.cookie).set('X-CSRF-Token', s.csrf);
    await closed;
    socket.close();
  });
});

describe('brute force protection', () => {
  test('account locks after repeated failures and login is rate limited', async () => {
    for (let i = 0; i < 3; i += 1) {
      await request(ctx.app).post('/api/auth/login').send({ email: 'staff@example.test', password: 'wrong-password-1' });
    }
    const locked = await request(ctx.app).post('/api/auth/login').send({ email: 'staff@example.test', password: PASSWORD });
    assert.equal(locked.status, 401, 'correct password refused while locked');

    let last;
    for (let i = 0; i < 12; i += 1) {
      last = await request(ctx.app).post('/api/auth/login').send({ email: 'admin@example.test', password: 'wrong-password-2' });
    }
    assert.equal(last.status, 429);
  });
});

describe('retention', () => {
  test('deletes enquiries closed longer ago than RETENTION_DAYS, with their notes, and keeps open ones', async () => {
    const { purgeExpiredEnquiries } = await import('../src/services/retention.service.js');
    const { EnquiryNote } = await import('../src/models/EnquiryNote.js');
    const old = new Date(Date.now() - 400 * 86_400_000);
    const base = { name: 'Retention Test', phone: '+919800000000', category: 'civil', message: 'An enquiry used to test the retention purge job.', consentAt: old };
    const [closedOld, openOld, closedRecent] = await Enquiry.create([
      { ...base, reference: 'RET-CLOSED-OLD', status: 'closed', statusChangedAt: old },
      { ...base, reference: 'RET-OPEN-OLD', status: 'in_review', statusChangedAt: old },
      { ...base, reference: 'RET-CLOSED-NEW', status: 'closed', statusChangedAt: new Date() },
    ]);
    await EnquiryNote.create({ enquiryId: closedOld._id, body: 'note', authorId: closedOld._id, authorName: 'Test' });

    assert.equal(await purgeExpiredEnquiries(), 1);
    assert.equal(await Enquiry.exists({ _id: closedOld._id }), null);
    assert.equal(await EnquiryNote.countDocuments({ enquiryId: closedOld._id }), 0);
    assert.ok(await Enquiry.exists({ _id: openOld._id }));
    assert.ok(await Enquiry.exists({ _id: closedRecent._id }));
    assert.ok(await AuditLog.exists({ action: 'retention.purged' }));
  });
});
