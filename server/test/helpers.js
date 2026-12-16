import http from 'node:http';
import mongoose from 'mongoose';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { config } from '../src/config/env.js';
import { Admin } from '../src/models/Admin.js';
import { hashPassword } from '../src/services/auth.service.js';
import { createSocketServer } from '../src/sockets/index.js';

export const ORIGIN = 'http://localhost:5173';
export const PASSWORD = 'TestPassword123';

export async function setup() {
  if (!config.mongoUri.includes('_test')) throw new Error('Tests must use a *_test database');
  await mongoose.connect(config.mongoUri);
  await mongoose.connection.dropDatabase();
  await Promise.all(mongoose.modelNames().map((n) => mongoose.model(n).syncIndexes()));
  const passwordHash = await hashPassword(PASSWORD);
  await Admin.create([
    { email: 'admin@example.test', name: 'Test Admin', role: 'admin', passwordHash },
    { email: 'staff@example.test', name: 'Test Staff', role: 'staff', passwordHash },
  ]);
  const app = createApp();
  const server = http.createServer(app);
  const io = createSocketServer(server);
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const { port } = /** @type {import('node:net').AddressInfo} */ (server.address());
  return { app, server, io, url: `http://127.0.0.1:${port}` };
}

export async function teardown(ctx) {
  ctx.io.close();
  await new Promise((r) => ctx.server.close(r));
  await mongoose.disconnect();
}

/** Log in and return the session cookie and CSRF token. */
export async function login(app, email = 'admin@example.test') {
  const res = await request(app).post('/api/auth/login').set('Origin', ORIGIN).send({ email, password: PASSWORD });
  if (res.status !== 200) throw new Error(`login failed: ${res.status}`);
  const cookie = res.headers['set-cookie'][0].split(';')[0];
  return { cookie, csrf: res.body.data.csrfToken };
}

export const validEnquiry = (overrides = {}) => ({
  name: 'Test Person',
  phone: '+91 98765 43210',
  email: 'person@example.test',
  category: 'customs',
  location: 'Test City',
  message: 'I received a show cause notice and would like to discuss it.',
  preferredContact: 'phone',
  consent: true,
  website: '',
  startedAt: Date.now() - 60_000,
  ...overrides,
});
