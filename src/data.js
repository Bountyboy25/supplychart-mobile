// Sample data for client testing — mirrors the SupplyChart web build.
// One shared record per order; every tier writes to the same chart.

export const orders = [
  {
    id: 'PO-88213',
    sku: 'SKU-4471',
    product: 'Cold-Brew Concentrate 12pk',
    qty: 4800,
    status: 'On Track',
    tier: 'carrier',
    origin: 'Vantage Foods — Plant 2',
    destination: 'NorthMart DC — Columbus',
    eta: 'Aug 9, 14:00',
    updated: '12 min ago',
    timeline: [
      { tier: 'manufacturer', event: 'Production complete', detail: 'Lot L-2231 · QA passed', time: 'Aug 3, 09:14', doc: 'QA-CERT-2231.pdf', source: 'ERP (auto)' },
      { tier: 'distributor', event: 'Allocated to order', detail: '4,800 units reserved', time: 'Aug 4, 11:02', doc: 'ALLOC-88213.pdf', source: 'API (auto)' },
      { tier: 'warehouse', event: 'Picked & staged', detail: 'Wave W-1180 · Dock 7', time: 'Aug 6, 06:40', doc: 'BOL-88213.pdf', source: 'WMS (auto)' },
      { tier: 'carrier', event: 'In transit', detail: 'Truck 412 · I-70 E', time: 'Aug 7, 05:15', doc: null, source: 'Telematics (auto)' },
      { tier: 'retailer', event: 'Receiving window confirmed', detail: 'Appt R-5520', time: 'Aug 7, 08:30', doc: 'APPT-5520.pdf', source: 'Portal (auto)' },
    ],
  },
  {
    id: 'PO-88164',
    sku: 'SKU-2205',
    product: 'Protein Bar Variety 24ct',
    qty: 12000,
    status: 'At Risk',
    tier: 'warehouse',
    origin: 'Summit Snacks — Reno',
    destination: 'NorthMart DC — Denver',
    eta: 'Aug 10, 09:00',
    updated: '4 min ago',
    timeline: [
      { tier: 'manufacturer', event: 'Production complete', detail: 'Lot L-9902', time: 'Aug 2, 15:20', doc: 'QA-CERT-9902.pdf', source: 'ERP (auto)' },
      { tier: 'distributor', event: 'Allocated to order', detail: '12,000 units', time: 'Aug 3, 10:11', doc: 'ALLOC-88164.pdf', source: 'Manual entry' },
      { tier: 'warehouse', event: 'Pick delayed', detail: 'Labor short — wave pushed 8h', time: 'Aug 7, 06:00', doc: null, source: 'WMS (auto)' },
    ],
  },
  {
    id: 'PO-88102',
    sku: 'SKU-8830',
    product: 'Sparkling Water 32pk',
    qty: 9600,
    status: 'Delayed',
    tier: 'carrier',
    origin: 'ClearSpring Bev — Tulsa',
    destination: 'NorthMart Store 214',
    eta: 'Aug 8, 18:00 (+22h)',
    updated: '31 min ago',
    timeline: [
      { tier: 'manufacturer', event: 'Production complete', detail: 'Lot L-7714', time: 'Jul 30, 13:45', doc: 'QA-CERT-7714.pdf', source: 'ERP (auto)' },
      { tier: 'distributor', event: 'Allocated to order', detail: '9,600 units', time: 'Jul 31, 09:30', doc: 'ALLOC-88102.pdf', source: 'API (auto)' },
      { tier: 'warehouse', event: 'Picked & staged', detail: 'Wave W-1102 · Dock 3', time: 'Aug 5, 07:10', doc: 'BOL-88102.pdf', source: 'WMS (auto)' },
      { tier: 'carrier', event: 'Breakdown reported', detail: 'Truck 388 — tow dispatched, load transfer', time: 'Aug 6, 20:05', doc: 'INC-388.pdf', source: 'Manual entry' },
    ],
  },
  {
    id: 'PO-88077',
    sku: 'SKU-1140',
    product: 'Oat Milk Barista 6pk',
    qty: 6400,
    status: 'Delivered',
    tier: 'retailer',
    origin: 'Field & Grain — Boise',
    destination: 'NorthMart DC — Columbus',
    eta: 'Delivered Aug 6, 11:22',
    updated: '1 day ago',
    timeline: [
      { tier: 'manufacturer', event: 'Production complete', detail: 'Lot L-5518', time: 'Jul 28, 08:00', doc: 'QA-CERT-5518.pdf', source: 'ERP (auto)' },
      { tier: 'distributor', event: 'Allocated to order', detail: '6,400 units', time: 'Jul 29, 14:40', doc: 'ALLOC-88077.pdf', source: 'API (auto)' },
      { tier: 'warehouse', event: 'Picked & staged', detail: 'Wave W-1055', time: 'Aug 4, 05:50', doc: 'BOL-88077.pdf', source: 'WMS (auto)' },
      { tier: 'carrier', event: 'In transit', detail: 'Truck 401', time: 'Aug 5, 04:20', doc: null, source: 'Telematics (auto)' },
      { tier: 'retailer', event: 'Received — no exceptions', detail: 'POD signed · 0 damages', time: 'Aug 6, 11:22', doc: 'POD-88077.pdf', source: 'Portal (auto)' },
    ],
  },
  {
    id: 'PO-88240',
    sku: 'SKU-3312',
    product: 'Trail Mix Family Size',
    qty: 7200,
    status: 'On Track',
    tier: 'manufacturer',
    origin: 'Summit Snacks — Reno',
    destination: 'NorthMart DC — Phoenix',
    eta: 'Aug 13, 10:00',
    updated: '55 min ago',
    timeline: [
      { tier: 'manufacturer', event: 'In production', detail: 'Line 4 · 62% complete', time: 'Aug 7, 04:00', doc: null, source: 'ERP (auto)' },
    ],
  },
];

// Rule-based threshold alerts (no ML until validated history exists)
export const alerts = [
  { id: 'AL-301', severity: 'high', rule: 'ETA slip > 12h', order: 'PO-88102', message: 'Carrier breakdown pushed ETA +22h past retailer appointment window.', time: '31 min ago', ack: false },
  { id: 'AL-298', severity: 'med', rule: 'Pick wave delayed > 4h', order: 'PO-88164', message: 'Denver-bound wave pushed 8h on labor shortage. Appointment still holds.', time: '2 h ago', ack: false },
  { id: 'AL-296', severity: 'med', rule: 'Manual entry unverified > 24h', order: 'PO-88164', message: 'Distributor allocation was manual — awaiting document match.', time: '3 h ago', ack: true },
  { id: 'AL-290', severity: 'low', rule: 'Integration heartbeat missed', order: '—', message: 'ClearSpring EDI feed missed 2 heartbeats, auto-recovered.', time: '6 h ago', ack: true },
];

// Chain Everywhere — connector health with manual-entry fallback
export const integrations = [
  { id: 'INT-1', partner: 'Vantage Foods', tier: 'manufacturer', type: 'ERP · SAP IDoc', health: 'Healthy', latency: '2.1s', lastSync: '3 min ago', fallback: false },
  { id: 'INT-2', partner: 'Summit Snacks', tier: 'manufacturer', type: 'Flat file · SFTP', health: 'Degraded', latency: '44 min', lastSync: '44 min ago', fallback: true },
  { id: 'INT-3', partner: 'ClearSpring Bev', tier: 'manufacturer', type: 'EDI 856/940', health: 'Healthy', latency: '4.8s', lastSync: '1 min ago', fallback: false },
  { id: 'INT-4', partner: 'MidState Distribution', tier: 'distributor', type: 'REST API', health: 'Healthy', latency: '1.2s', lastSync: '2 min ago', fallback: false },
  { id: 'INT-5', partner: 'RoadLink Carriers', tier: 'carrier', type: 'Telematics API', health: 'Healthy', latency: '0.8s', lastSync: '1 min ago', fallback: false },
  { id: 'INT-6', partner: 'NorthMart Retail', tier: 'retailer', type: 'ChainView portal', health: 'Healthy', latency: '—', lastSync: '5 min ago', fallback: false },
];

// Executive dashboard — phased rollout with utilization gate
export const dashboard = {
  kpis: [
    { label: 'Orders in chain', value: '312', delta: '+18 vs last wk', good: true },
    { label: 'On-time to appt', value: '94.2%', delta: '+1.1 pts', good: true },
    { label: 'Data from source docs', value: '87%', delta: '13% manual', good: true },
    { label: 'Open exceptions', value: '7', delta: '2 high', good: false },
  ],
  phases: [
    { name: 'Prove It', desc: 'Parallel-run vs legacy · 1 lane', pct: 100, state: 'Complete' },
    { name: 'Connect It', desc: 'Partner integrations live · 6 of 8', pct: 75, state: 'Active' },
    { name: 'Scale It', desc: 'All lanes + ChainView rollout', pct: 10, state: 'Gated' },
  ],
  utilizationGate: { pct: 68, target: 80, note: 'Scale It unlocks at 80% daily active floor usage' },
  parallelRun: { matched: '98.6%', checked: 4120, discrepancies: 58, window: 'Last 14 days' },
};
