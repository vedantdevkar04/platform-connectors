import { createHmac } from 'node:crypto';

const TTL_HOURS = 72;

export function signedLink(base, recordId, now = Date.now()) {
  const expires = now + TTL_HOURS * 3600 * 1000;
  const sig = createHmac('sha256', process.env.NOTIFY_LINK_SECRET)
    .update(recordId + ':' + expires).digest('hex');
  return base + '/r/' + recordId + '?e=' + expires + '&s=' + sig;
}
