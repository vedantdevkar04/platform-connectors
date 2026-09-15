import { syncAccounts } from '../connectors/salesforce.js';

// Marketing reads Accounts through the platform so it shares retry + quota limits.
export async function marketingAccounts(client, since) {
  return syncAccounts(client, since);
}
