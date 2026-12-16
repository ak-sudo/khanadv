/**
 * DEVELOPMENT ONLY: insert synthetic enquiries so the dashboard has something to show.
 * Every record is visibly fake (".test" emails, "[SYNTHETIC]" messages) and the script
 * refuses to run against production or any non-local database.
 *
 *   npm run seed:dev            add 24 synthetic enquiries
 *   npm run seed:dev -- --clear remove previously seeded synthetic enquiries first
 */
import mongoose from 'mongoose';
import { config } from '../src/config/env.js';
import { Enquiry } from '../src/models/Enquiry.js';
import { enquiryReference } from '../src/utils/crypto.js';
import { isLocalMongo, parseArgs } from './_cli.js';

const { values } = parseArgs({ options: { clear: { type: 'boolean', default: false }, count: { type: 'string', default: '24' } } });

if (config.isProd) throw new Error('Refusing to seed: NODE_ENV is production.');
if (!isLocalMongo(config.mongoUri)) throw new Error('Refusing to seed: MONGODB_URI is not a local database.');

const categories = ['matrimonial', 'customs', 'other', 'unsure'];
const statuses = ['new', 'new', 'new', 'contacted', 'in_review', 'closed', 'spam'];
const messages = {
  matrimonial: 'Synthetic test enquiry about a family matter, used only to exercise the dashboard.',
  customs: 'Synthetic test enquiry about a customs notice, used only to exercise the dashboard.',
  other: 'Synthetic test enquiry about another matter, used only to exercise the dashboard.',
  unsure: 'Synthetic test enquiry from someone unsure of the category, used only for testing.',
};

await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 8000 });
try {
  if (values.clear) {
    const { deletedCount } = await Enquiry.deleteMany({ email: mongoose.trusted({ $regex: '@example\\.test$' }) });
    console.log(`Removed ${deletedCount} synthetic enquiries.`);
  }
  const count = Math.min(200, Math.max(1, Number(values.count) || 24));
  const docs = Array.from({ length: count }, (_, i) => {
    const n = String(i + 1).padStart(2, '0');
    const category = categories[i % categories.length];
    const status = statuses[i % statuses.length];
    const createdAt = new Date(Date.now() - i * 9 * 3_600_000);
    return {
      reference: enquiryReference(),
      name: `Synthetic Test Person ${n}`,
      phone: `+91 90000 000${n}`,
      email: `synthetic.${n}@example.test`,
      category,
      location: 'Test City',
      message: `[SYNTHETIC DEV DATA] ${messages[category]}`,
      preferredContact: i % 3 === 0 ? 'email' : 'phone',
      consentAt: createdAt,
      status,
      statusChangedAt: status === 'new' ? undefined : createdAt,
      createdAt,
      updatedAt: createdAt,
    };
  });
  await Enquiry.insertMany(docs, { timestamps: false });
  console.log(`✔ Inserted ${docs.length} synthetic enquiries into the local development database.`);
} finally {
  await mongoose.disconnect();
}
