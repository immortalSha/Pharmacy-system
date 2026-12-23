import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEMO_DATE, batches, suppliers } from '../prototype/data.mjs';
import { dayNumber, batchBlock, cartIssues, alternateBatch, checkout, inventoryAlerts, supplierStatement } from '../prototype/domain.mjs';

test('invalid or unknown expiry fails closed', () => {
  assert.ok(Number.isNaN(dayNumber('2026-02-30')));
  assert.equal(batchBlock({...batches[1], expiry:'unknown'}, DEMO_DATE), 'Expiry or batch unknown');
  assert.equal(batchBlock(batches[1], 'invalid'), 'Expiry or batch unknown');
});
test('expired and same-day batches are blocked', () => {
  assert.equal(batchBlock(batches[0], DEMO_DATE), 'Expired batch');
  assert.equal(batchBlock({...batches[1], expiry:DEMO_DATE}, DEMO_DATE), 'Expired batch');
});
test('quarantined or out-of-stock batches cannot sell', () => {
  assert.equal(batchBlock({...batches[1], status:'quarantined'}, DEMO_DATE), 'Not available for sale');
  assert.equal(batchBlock(batches[5], DEMO_DATE), 'Insufficient stock');
});
test('alternate respects SKU, eligibility and already reserved quantity', () => {
  assert.equal(alternateBatch(batches[0], batches, DEMO_DATE, 1).id, 'LOT-A02');
  assert.equal(alternateBatch(batches[0], batches, DEMO_DATE, 1, [{id:'LOT-A02',quantity:34}]), null);
});
test('invalid quantities and duplicate cart entries cannot oversell', () => {
  assert.equal(cartIssues([{id:'LOT-A02',quantity:20},{id:'LOT-A02',quantity:20}], batches, DEMO_DATE)[0].reason, 'Insufficient stock');
  assert.equal(checkout([{id:'LOT-A02',quantity:0}],batches,DEMO_DATE).ok,false);
  assert.equal(checkout([{id:'LOT-A02',quantity:NaN}],batches,DEMO_DATE).ok,false);
});
test('blocked checkout is atomic; successful checkout returns updated stock', () => {
  const blocked = checkout([{id:'LOT-A01',quantity:1},{id:'LOT-A02',quantity:2}], batches, DEMO_DATE);
  assert.equal(blocked.ok,false);
  assert.equal(blocked.batches,batches);
  const success = checkout([{id:'LOT-A02',quantity:2}],batches,DEMO_DATE);
  assert.equal(success.ok,true);
  assert.equal(success.batches[1].stock,32);
  assert.equal(success.totalPaise,24000);
  assert.equal(batches[1].stock,34);
});
test('alerts rank expired and out-of-stock above near-expiry and low-stock', () => {
  const alerts = inventoryAlerts(batches, DEMO_DATE);
  assert.equal(alerts[0].title,'Expired batch');
  assert.ok(alerts.some(alert => alert.title === 'Near expiry'));
  assert.ok(alerts.some(alert => alert.title === 'Low stock'));
  assert.deepEqual(alerts.map(a=>a.severity),alerts.map(a=>a.severity).sort((a,b)=>a-b));
});
test('statement totals reconcile with aging and partial payments', () => {
  const statement = supplierStatement(suppliers[0],DEMO_DATE);
  assert.equal(statement.total,4000000);
  assert.deepEqual(statement.aging,[1600000,1000000,1400000,0]);
  assert.equal(statement.rows.reduce((sum,row)=>sum+row.outstanding,0),statement.total);
});
