const REQUIRED = ['SALESFORCE_URL', 'COMMERCE_API_URL', 'NOTIFY_LINK_SECRET'];

export function loadConfig(env = process.env) {
  const missing = REQUIRED.filter(k => !env[k]);
  if (missing.length) throw new Error('Missing config: ' + missing.join(', '));
  return { salesforceUrl: env.SALESFORCE_URL, commerceUrl: env.COMMERCE_API_URL };
}
