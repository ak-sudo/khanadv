/**
 * Provision or reset a dashboard account. There is deliberately no public registration endpoint.
 *
 *   npm run admin:create -- --email partner@example.com --name "Full Name" --role admin
 *   npm run admin:create -- --email partner@example.com --reset-password
 *
 * The password is read from a hidden prompt, or from ADMIN_PASSWORD for non-interactive deploys
 * (unset it afterwards).
 */
import { ADMIN_ROLES, EMAIL_PATTERN } from '@lawfirm/shared';
import mongoose from 'mongoose';
import { config } from '../src/config/env.js';
import { Admin } from '../src/models/Admin.js';
import { hashPassword, passwordProblem } from '../src/services/auth.service.js';
import { revokeAllSessions } from '../src/services/session.service.js';
import { parseArgs, promptHidden } from './_cli.js';

const { values } = parseArgs({
  options: {
    email: { type: 'string' },
    name: { type: 'string' },
    role: { type: 'string', default: 'staff' },
    'reset-password': { type: 'boolean', default: false },
  },
});

function fail(message) {
  console.error(`✖ ${message}`);
  process.exit(1);
}

const email = values.email?.trim().toLowerCase();
if (!email || !EMAIL_PATTERN.test(email)) fail('Provide a valid --email.');
if (!ADMIN_ROLES.includes(values.role)) fail(`--role must be one of: ${ADMIN_ROLES.join(', ')}`);

await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 8000 });
try {
  const existing = await Admin.findOne({ email });
  if (existing && !values['reset-password']) fail('An account with that email already exists. Use --reset-password to change its password.');
  if (!existing && values['reset-password']) fail('No account with that email exists.');
  if (!existing && !values.name?.trim()) fail('Provide --name for a new account.');

  let password = process.env.ADMIN_PASSWORD;
  if (!password) {
    if (!process.stdin.isTTY) fail('Run interactively, or provide ADMIN_PASSWORD in the environment.');
    password = await promptHidden('Password: ');
    const confirm = await promptHidden('Confirm password: ');
    if (password !== confirm) fail('Passwords do not match.');
  }
  const problem = passwordProblem(password);
  if (problem) fail(problem);

  const passwordHash = await hashPassword(password);
  if (existing) {
    await Admin.updateOne({ _id: existing._id }, { $set: { passwordHash, passwordChangedAt: new Date(), failedLoginCount: 0 }, $unset: { lockUntil: 1 } });
    await revokeAllSessions(existing._id);
    console.log(`✔ Password reset for ${email}. All of that account's sessions were revoked.`);
  } else {
    await Admin.create({ email, name: values.name.trim(), role: values.role, passwordHash, passwordChangedAt: new Date() });
    console.log(`✔ Created ${values.role} account for ${email}.`);
  }
} finally {
  await mongoose.disconnect();
}
