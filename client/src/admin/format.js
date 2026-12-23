import { ENQUIRY_CATEGORIES, ENQUIRY_STATUSES, labelFor } from '@lawfirm/shared';

const dateTime = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
const rtf = new Intl.RelativeTimeFormat('en-IN', { numeric: 'auto' });

export const formatDateTime = (d) => (d ? dateTime.format(new Date(d)) : '—');

export function formatRelative(d) {
  const diff = (new Date(d).getTime() - Date.now()) / 1000;
  const abs = Math.abs(diff);
  if (abs < 60) return 'just now';
  if (abs < 3600) return rtf.format(Math.round(diff / 60), 'minute');
  if (abs < 86_400) return rtf.format(Math.round(diff / 3600), 'hour');
  if (abs < 86_400 * 7) return rtf.format(Math.round(diff / 86_400), 'day');
  return formatDateTime(d);
}

export const categoryLabel = (v) => labelFor(ENQUIRY_CATEGORIES, v);
export const statusLabel = (v) => labelFor(ENQUIRY_STATUSES, v);

export const AUDIT_LABELS = {
  'auth.login.success': 'Signed in',
  'auth.login.failure': 'Failed sign-in',
  'auth.login.locked': 'Sign-in blocked (locked)',
  'auth.logout': 'Signed out',
  'enquiry.viewed': 'Viewed enquiry',
  'enquiry.status_changed': 'Changed status',
  'enquiry.note_added': 'Added note',
  'retention.purged': 'Deleted expired enquiries',
};
