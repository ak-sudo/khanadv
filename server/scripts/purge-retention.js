/**
 * Delete closed and spam enquiries (and their notes) closed more than RETENTION_DAYS ago.
 * The API also does this automatically once a day (src/services/retention.service.js); this script is for
 * checking or running it by hand. Dry run by default; pass --confirm to delete. Logs counts only.
 *
 *   npm run retention:purge
 *   npm run retention:purge -- --confirm
 */
import mongoose from 'mongoose';
import { config } from '../src/config/env.js';
import { findExpiredEnquiryIds, purgeExpiredEnquiries } from '../src/services/retention.service.js';
import { parseArgs } from './_cli.js';

const { values } = parseArgs({ options: { confirm: { type: 'boolean', default: false } } });

await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 8000 });
try {
  const { cutoff, ids } = await findExpiredEnquiryIds();
  console.log(`${ids.length} enquiries closed or marked spam before ${cutoff.toISOString().slice(0, 10)} (retention ${config.retentionDays} days).`);
  if (!values.confirm) console.log('Dry run only. Re-run with --confirm to delete them.');
  else if (ids.length) console.log(`✔ Deleted ${await purgeExpiredEnquiries()} enquiries and their notes.`);
} finally {
  await mongoose.disconnect();
}
