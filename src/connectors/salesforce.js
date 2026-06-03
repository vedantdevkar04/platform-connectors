// Salesforce connector: pulls Account and Contact records into the platform.
export async function syncAccounts(client, since) {
  const page = await client.query('SELECT Id, Name FROM Account WHERE LastModifiedDate > ' + since);
  return page.records;
}
