export function dayNumber(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const time = Date.parse(value + 'T00:00:00Z');
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value ? time / 86400000 : NaN;
}

// Demo policy: exact expiry dates, expired on or before the example date.
// Actual pharmacy expiry policy must be validated before production.
export function batchBlock(batch, date, quantity = 1) {
  if (!batch || !Number.isFinite(dayNumber(date)) || !Number.isFinite(dayNumber(batch.expiry))) return 'Expiry or batch unknown';
  if (dayNumber(batch.expiry) <= dayNumber(date)) return 'Expired batch';
  if (batch.status !== 'active') return 'Not available for sale';
  if (!Number.isSafeInteger(quantity) || quantity < 1) return 'Invalid quantity';
  if (!Number.isSafeInteger(batch.stock) || batch.stock < quantity) return 'Insufficient stock';
  return null;
}

export function cartIssues(cart, batches, date) {
  const quantities = new Map();
  for (const line of cart) {
    if (!Number.isSafeInteger(line.quantity) || line.quantity < 1) quantities.set(line.id, NaN);
    else quantities.set(line.id, (quantities.get(line.id) ?? 0) + line.quantity);
  }
  return [...quantities].flatMap(([id, quantity]) => {
    const reason = batchBlock(batches.find(batch => batch.id === id), date, quantity);
    return reason ? [{ id, reason }] : [];
  });
}

export function alternateBatch(batch, batches, date, quantity, cart = []) {
  if (!batch) return null;
  return batches.filter(item => item.sku === batch.sku && item.id !== batch.id &&
    !batchBlock(item, date, quantity + cart.filter(line => line.id === item.id).reduce((sum, line) => sum + line.quantity, 0)))
    .sort((a, b) => a.expiry.localeCompare(b.expiry))[0] ?? null;
}

export function checkout(cart, batches, date) {
  if (!cart.length) return { ok: false, reason: 'Cart is empty', batches };
  const problems = cartIssues(cart, batches, date);
  if (problems.length) return { ok: false, reason: problems[0].reason, batches };
  const next = batches.map(batch => ({ ...batch, stock: batch.stock - cart.filter(line => line.id === batch.id).reduce((sum, line) => sum + line.quantity, 0) }));
  return { ok: true, batches: next, totalPaise: cart.reduce((sum, line) => sum + batches.find(batch => batch.id === line.id).pricePaise * line.quantity, 0) };
}

export function inventoryAlerts(batches, date) {
  const today = dayNumber(date);
  return batches.flatMap(batch => {
    const days = dayNumber(batch.expiry) - today;
    const alerts = [];
    if (!Number.isFinite(days) || days <= 0) alerts.push({ id: batch.id + ':expiry', batch, severity: 0, title: Number.isFinite(days) ? 'Expired batch' : 'Unknown expiry', action: 'Draft quarantine review', detail: Number.isFinite(days) ? 'Not eligible for sale' : 'Verify expiry before sale' });
    else if (days <= 30) alerts.push({ id: batch.id + ':expiry', batch, severity: 1, title: 'Near expiry', action: 'Draft expiry review', detail: days + ' days remaining' });
    if (batch.status === 'active' && days > 0 && batch.stock < batch.minStock) alerts.push({ id: batch.id + ':stock', batch, severity: batch.stock === 0 ? 0 : 2, title: batch.stock === 0 ? 'Out of stock' : 'Low stock', action: 'Draft replenishment', detail: batch.stock + ' units · minimum ' + batch.minStock });
    return alerts;
  }).sort((a, b) => a.severity - b.severity || a.batch.id.localeCompare(b.batch.id));
}

export function supplierStatement(supplier, date) {
  const rows = supplier.invoices.map(invoice => {
    const outstanding = invoice.amountPaise - invoice.paidPaise;
    const days = Math.max(0, dayNumber(date) - dayNumber(invoice.due));
    const band = days === 0 ? 0 : days <= 30 ? 1 : days <= 60 ? 2 : 3;
    return { ...invoice, outstanding, days, band };
  });
  const aging = [0, 0, 0, 0];
  rows.forEach(row => aging[row.band] += row.outstanding);
  return { rows, aging, total: aging.reduce((a, b) => a + b, 0) };
}
