import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts, tiers, statusColors } from './theme';

export function TierBadge({ tier, small }) {
  const t = tiers[tier];
  if (!t) return null;
  return (
    <View style={[st.badge, { borderColor: t.color }, small && st.badgeSmall]}>
      <View style={[st.dot, { backgroundColor: t.color }]} />
      <Text style={[st.badgeText, { color: t.color }, small && st.badgeTextSmall]}>
        {small ? t.short : t.label}
      </Text>
    </View>
  );
}

export function StatusPill({ status }) {
  const c = statusColors[status] || colors.muted;
  return (
    <View style={[st.pill, { backgroundColor: c + '22', borderColor: c + '55' }]}>
      <Text style={[st.pillText, { color: c }]}>{status}</Text>
    </View>
  );
}

export function Card({ children, style }) {
  return <View style={[st.card, style]}>{children}</View>;
}

export function SectionTitle({ children, right }) {
  return (
    <View style={st.sectionRow}>
      <Text style={st.sectionTitle}>{children}</Text>
      {right ? <Text style={st.sectionRight}>{right}</Text> : null}
    </View>
  );
}

export function Mono({ children, style }) {
  return <Text style={[st.mono, style]}>{children}</Text>;
}

export function ProgressBar({ pct, color }) {
  return (
    <View style={st.barTrack}>
      <View style={[st.barFill, { width: `${Math.min(pct, 100)}%`, backgroundColor: color || colors.accent }]} />
    </View>
  );
}

const st = StyleSheet.create({
  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    borderWidth: 1, borderRadius: 999, paddingHorizontal: 9, paddingVertical: 3,
    backgroundColor: colors.panelAlt,
  },
  badgeSmall: { paddingHorizontal: 7, paddingVertical: 2 },
  dot: { width: 6, height: 6, borderRadius: 3 },
  badgeText: { fontFamily: fonts.bodySemi, fontSize: 12, letterSpacing: 0.4 },
  badgeTextSmall: { fontSize: 10 },
  pill: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 },
  pillText: { fontFamily: fonts.bodySemi, fontSize: 12 },
  card: {
    backgroundColor: colors.panel, borderColor: colors.border, borderWidth: 1,
    borderRadius: 14, padding: 14, marginBottom: 10,
  },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 6, marginBottom: 8 },
  sectionTitle: { fontFamily: fonts.display, fontSize: 20, color: colors.text, letterSpacing: 0.6, textTransform: 'uppercase' },
  sectionRight: { fontFamily: fonts.mono, fontSize: 11, color: colors.faint },
  mono: { fontFamily: fonts.mono, fontSize: 12, color: colors.muted },
  barTrack: { height: 6, borderRadius: 3, backgroundColor: colors.border, overflow: 'hidden' },
  barFill: { height: 6, borderRadius: 3 },
});
