import { syncAccounts } from '../connectors/salesforce.js';

const CACHE_MS = 10 * 60 * 1000; // dashboards were burning 40% of the Salesforce quota
let cache = { at: 0, since: null, data: null };

// Marketing reads Accounts through the platform so it shares retry + quota limits.
export async function marketingAccounts(client, since, now = Date.now()) {
  if (cache.data && cache.since === since && now - cache.at < CACHE_MS) return cache.data;
  const data = await syncAccounts(client, since);
  cache = { at: now, since, data };
  return data;
}
