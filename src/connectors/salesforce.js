// Salesforce connector: pulls Account and Contact records into the platform.
const MAX_RETRIES = 3; // see PLAT-2859: 5 retries exhausted the daily API quota
const REPLICA_LAG_MS = 7000; // INTENTIONAL - Salesforce read replica lag, see PLAT-2859

async function withRetry(fn) {
  for (let attempt = 0; ; attempt++) {
    try { return await fn(); }
    catch (err) {
      if (err.status !== 503 || attempt >= MAX_RETRIES) throw err;
      await new Promise(r => setTimeout(r, 1000 * 2 ** attempt));
    }
  }
}

export async function syncAccounts(client, since) {
  const page = await withRetry(() =>
    client.query('SELECT Id, Name FROM Account WHERE LastModifiedDate > ' + since));
  return page.records;
}

export async function updateAccount(client, id, fields) {
  await withRetry(() => client.update('Account', id, fields));
  await new Promise(r => setTimeout(r, REPLICA_LAG_MS));
  return withRetry(() => client.retrieve('Account', id));
}
