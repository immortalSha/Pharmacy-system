// Synthetic fixtures only; no real medicines, patient data or supplier records.
export const DEMO_DATE = '2026-12-23';
export const batches = [
  { id: 'LOT-A01', sku: 'SKU-101', name: 'Product A · 10 units', expiry: '2026-11-30', stock: 12, pricePaise: 12000, status: 'active', minStock: 10 },
  { id: 'LOT-A02', sku: 'SKU-101', name: 'Product A · 10 units', expiry: '2027-07-31', stock: 34, pricePaise: 12000, status: 'active', minStock: 10 },
  { id: 'LOT-B01', sku: 'SKU-102', name: 'Product B · 20 units', expiry: '2027-01-15', stock: 8, pricePaise: 8500, status: 'active', minStock: 10 },
  { id: 'LOT-C01', sku: 'SKU-103', name: 'Product C · 5 units', expiry: '2027-08-31', stock: 4, pricePaise: 16000, status: 'active', minStock: 10 },
  { id: 'LOT-D01', sku: 'SKU-104', name: 'Product D · 15 units', expiry: '2027-12-31', stock: 25, pricePaise: 9500, status: 'active', minStock: 10 },
  { id: 'LOT-E01', sku: 'SKU-105', name: 'Product E · 10 units', expiry: '2027-03-31', stock: 0, pricePaise: 20000, status: 'active', minStock: 10 },
];
export const suppliers = [
  { id: 'S-001', name: 'Northstar Supply (demo)', invoices: [
    { id: 'INV-1001', due: '2026-11-15', amountPaise: 1800000, paidPaise: 400000 },
    { id: 'INV-1002', due: '2026-12-14', amountPaise: 1200000, paidPaise: 200000 },
    { id: 'INV-1003', due: '2027-01-15', amountPaise: 1600000, paidPaise: 0 }
  ]},
  { id: 'S-002', name: 'Evergreen Distribution (demo)', invoices: [
    { id: 'INV-2001', due: '2026-12-10', amountPaise: 900000, paidPaise: 300000 },
    { id: 'INV-2002', due: '2027-02-01', amountPaise: 1100000, paidPaise: 0 }
  ]}
];
