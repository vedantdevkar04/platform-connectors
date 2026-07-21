import { syncAccounts } from './salesforce.js';

export async function syncContacts(client, since) {
  // TODO(PLAT-2859): deleted Contacts are never removed - needs queryAll permission
  const page = await client.query('SELECT Id, Email, AccountId FROM Contact WHERE LastModifiedDate > ' + since);
  return page.records;
}

export { syncAccounts };
