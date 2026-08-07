// SupplyChart design system — dark theme, tier-colored visual language
export const colors = {
  bg: '#0B0F17',
  panel: '#121826',
  panelAlt: '#0F1420',
  border: '#1F2A3C',
  text: '#E6EDF7',
  muted: '#8B99B0',
  faint: '#5B6B84',
  accent: '#60A5FA',
  good: '#34D399',
  warn: '#FBBF24',
  bad: '#F87171',
};

// Five supply chain tiers — the "order chart" spans all of them
export const tiers = {
  manufacturer: { label: 'Manufacturer', short: 'MFG', color: '#A78BFA' },
  distributor: { label: 'Distributor', short: 'DST', color: '#60A5FA' },
  warehouse: { label: 'Warehouse', short: 'WHS', color: '#2DD4BF' },
  carrier: { label: 'Carrier', short: 'CAR', color: '#FBBF24' },
  retailer: { label: 'Retailer', short: 'RTL', color: '#34D399' },
};

export const statusColors = {
  'On Track': colors.good,
  'At Risk': colors.warn,
  Delayed: colors.bad,
  Delivered: colors.muted,
};

export const fonts = {
  display: 'BarlowCondensed_600SemiBold',
  displayBold: 'BarlowCondensed_700Bold',
  body: 'Barlow_400Regular',
  bodyMedium: 'Barlow_500Medium',
  bodySemi: 'Barlow_600SemiBold',
  mono: 'IBMPlexMono_500Medium',
};
