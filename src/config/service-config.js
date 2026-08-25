const REQUIRED = ['SALESFORCE_URL', 'COMMERCE_API_URL', 'NOTIFY_LINK_SECRET'];

export function loadConfig(env = process.env) {
  const prefix = env.CONFIG_ENV ? env.CONFIG_ENV.toUpperCase() + '_' : '';
  const get = k => env[prefix + k] ?? env[k];
  const missing = REQUIRED.filter(k => !get(k));
  if (missing.length) throw new Error('Missing config: ' + missing.join(', '));
  return { salesforceUrl: get('SALESFORCE_URL'), commerceUrl: get('COMMERCE_API_URL') };
}
