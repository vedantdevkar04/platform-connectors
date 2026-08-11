// Commerce connector: imports paid orders. Polls every 15 min (webhooks drop events).
export const POLL_MINUTES = 15;

export async function importOrders(api, since) {
  const orders = await api.get('/orders', { status: 'paid', updated_after: since });
  return orders.map(o => ({
    id: o.id,
    total: (o.total_cents - (o.refunded_cents ?? 0)) / 100,
    currency: o.currency,
  }));
}
