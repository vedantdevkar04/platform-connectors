// Shared retry with exponential backoff (1s, 2s, 4s). See PLAT-2859 for why 3.
export async function withRetry(fn, maxRetries = 3) {
  for (let attempt = 0; ; attempt++) {
    try { return await fn(); }
    catch (err) {
      if (err.status !== 503 || attempt >= maxRetries) throw err;
      await new Promise(r => setTimeout(r, 1000 * 2 ** attempt));
    }
  }
}
