import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { colors, fonts } from '../theme';
import { integrations } from '../data';
import { Card, TierBadge, Mono, SectionTitle } from '../components';

const healthColor = { Healthy: colors.good, Degraded: colors.warn, Down: colors.bad };

// Chain Everywhere — connector health. Manual-entry fallback is a feature.
export default function IntegrationsScreen() {
  const healthy = integrations.filter((i) => i.health === 'Healthy').length;
  return (
    <View style={st.wrap}>
      <SectionTitle right={`${healthy}/${integrations.length} healthy`}>Chain Everywhere</SectionTitle>
      <Text style={st.note}>Integration gaps fall back to manual entry — never a blank chart</Text>
      <FlatList
        data={integrations}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 90 }}
        renderItem={({ item: i }) => (
          <Card>
            <View style={st.top}>
              <Text style={st.partner}>{i.partner}</Text>
              <View style={st.healthWrap}>
                <View style={[st.healthDot, { backgroundColor: healthColor[i.health] }]} />
                <Text style={[st.healthText, { color: healthColor[i.health] }]}>{i.health}</Text>
              </View>
            </View>
            <Text style={st.type}>{i.type}</Text>
            <View style={st.metaRow}>
              <TierBadge tier={i.tier} small />
              <Mono style={{ fontSize: 10 }}>
                sync {i.lastSync} · latency {i.latency}
              </Mono>
            </View>
            {i.fallback && (
              <View style={st.fallback}>
                <Text style={st.fallbackText}>⚠ Manual-entry fallback active — feed degraded, floor keeps charting</Text>
              </View>
            )}
          </Card>
        )}
      />
    </View>
  );
}

const st = StyleSheet.create({
  wrap: { flex: 1, paddingHorizontal: 14 },
  note: { fontFamily: fonts.mono, fontSize: 10, color: colors.faint, marginBottom: 10 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  partner: { fontFamily: fonts.bodySemi, fontSize: 16, color: colors.text },
  healthWrap: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  healthDot: { width: 8, height: 8, borderRadius: 4 },
  healthText: { fontFamily: fonts.bodyMedium, fontSize: 12 },
  type: { fontFamily: fonts.mono, fontSize: 11, color: colors.muted, marginTop: 3 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  fallback: {
    marginTop: 10, backgroundColor: colors.warn + '15', borderColor: colors.warn + '55',
    borderWidth: 1, borderRadius: 8, padding: 8,
  },
  fallbackText: { fontFamily: fonts.body, fontSize: 12, color: colors.warn },
});
