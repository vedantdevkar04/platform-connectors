import { createHmac, timingSafeEqual } from 'node:crypto';

const SECRETS = ['NOTIFY_LINK_SECRET', 'NOTIFY_LINK_SECRET_PREVIOUS'];

export function verifyLink(recordId, expires, sig, now = Date.now()) {
  if (Number(expires) < now) return false;
  return SECRETS.some(name => {
    const secret = process.env[name];
    if (!secret) return false;
    const expected = createHmac('sha256', secret).update(recordId + ':' + expires).digest();
    const given = Buffer.from(sig, 'hex');
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
}
