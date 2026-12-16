/**
 * Delete closed and spam enquiries (and their notes) older than RETENTION_DAYS.
 * Dry run by default; pass --confirm to delete. Logs counts only, never personal data.
 *
 *   npm run retention:purge
 *   npm run retention:purge -- --confirm
 */
import mongoose from 'mongoose';
import { config } from '../src/config/env.js';
import { Enquiry } from '../src/models/Enquiry.js';
import { EnquiryNote } from '../src/models/EnquiryNote.js';
import { parseArgs } from './_cli.js';

const { values } = parseArgs({ options: { confirm: { type: 'boolean', default: false } } });
const cutoff = new Date(Date.now() - config.retentionDays * 24 * 3_600_000);
const filter = {
  status: mongoose.trusted({ $in: ['closed', 'spam'] }),
  updatedAt: mongoose.trusted({ $lt: cutoff }),
};

await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 8000 });
try {
  const ids = (await Enquiry.find(filter).select('_id').lean()).map((d) => d._id);
  console.log(`${ids.length} enquiries closed or marked spam before ${cutoff.toISOString().slice(0, 10)} (retention ${config.retentionDays} days).`);
  if (!values.confirm) {
    console.log('Dry run only. Re-run with --confirm to delete them.');
  } else if (ids.length) {
    const notes = await EnquiryNote.deleteMany({ enquiryId: mongoose.trusted({ $in: ids }) });
    const enquiries = await Enquiry.deleteMany({ _id: mongoose.trusted({ $in: ids }) });
    console.log(`✔ Deleted ${enquiries.deletedCount} enquiries and ${notes.deletedCount} notes.`);
  }
} finally {
  await mongoose.disconnect();
}
