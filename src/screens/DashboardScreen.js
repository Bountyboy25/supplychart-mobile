import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors, fonts } from '../theme';
import { dashboard } from '../data';
import { Card, Mono, SectionTitle, ProgressBar } from '../components';

const phaseColor = { Complete: colors.good, Active: colors.accent, Gated: colors.faint };

// Executive governance — phased rollout with a utilization gate.
export default function DashboardScreen() {
  const { kpis, phases, utilizationGate, parallelRun } = dashboard;
  return (
    <ScrollView style={st.wrap} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 90 }}>
      <SectionTitle right="Live">Executive View</SectionTitle>

      <View style={st.kpiGrid}>
        {kpis.map((k) => (
          <Card key={k.label} style={st.kpiCard}>
            <Text style={st.kpiValue}>{k.value}</Text>
            <Text style={st.kpiLabel}>{k.label}</Text>
            <Text style={[st.kpiDelta, { color: k.good ? colors.good : colors.bad }]}>{k.delta}</Text>
          </Card>
        ))}
      </View>

      <Text style={st.blockHeader}>ROLLOUT — PROVE IT / CONNECT IT / SCALE IT</Text>
      {phases.map((p) => (
        <Card key={p.name}>
          <View style={st.phaseTop}>
            <Text style={st.phaseName}>{p.name}</Text>
            <Text style={[st.phaseState, { color: phaseColor[p.state] }]}>{p.state}</Text>
          </View>
          <Text style={st.phaseDesc}>{p.desc}</Text>
          <View style={{ marginTop: 10 }}>
            <ProgressBar pct={p.pct} color={phaseColor[p.state]} />
          </View>
          <Mono style={{ marginTop: 6, fontSize: 10 }}>{p.pct}%</Mono>
        </Card>
      ))}

      <Text style={st.blockHeader}>UTILIZATION GATE</Text>
      <Card>
        <View style={st.phaseTop}>
          <Text style={st.gateValue}>{utilizationGate.pct}%</Text>
          <Mono style={{ fontSize: 11 }}>target {utilizationGate.target}%</Mono>
        </View>
        <View style={{ marginTop: 8 }}>
          <ProgressBar
            pct={(utilizationGate.pct / utilizationGate.target) * 100}
            color={utilizationGate.pct >= utilizationGate.target ? colors.good : colors.warn}
          />
        </View>
        <Text style={st.gateNote}>{utilizationGate.note}</Text>
      </Card>

      <Text style={st.blockHeader}>PARALLEL-RUN VALIDATION</Text>
      <Card>
        <View style={st.prRow}>
          <View style={st.prCell}>
            <Text style={[st.prValue, { color: colors.good }]}>{parallelRun.matched}</Text>
            <Text style={st.prLabel}>matched vs legacy</Text>
          </View>
          <View style={st.prCell}>
            <Text style={st.prValue}>{parallelRun.checked.toLocaleString()}</Text>
            <Text style={st.prLabel}>records checked</Text>
          </View>
          <View style={st.prCell}>
            <Text style={[st.prValue, { color: colors.warn }]}>{parallelRun.discrepancies}</Text>
            <Text style={st.prLabel}>discrepancies</Text>
          </View>
        </View>
        <Mono style={{ marginTop: 10, fontSize: 10 }}>{parallelRun.window} · trust before cutover</Mono>
      </Card>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { flex: 1, paddingHorizontal: 14 },
  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  kpiCard: { flexBasis: '47%', flexGrow: 1, marginBottom: 0 },
  kpiValue: { fontFamily: fonts.displayBold, fontSize: 30, color: colors.text },
  kpiLabel: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginTop: 2 },
  kpiDelta: { fontFamily: fonts.mono, fontSize: 10, marginTop: 6 },
  blockHeader: { fontFamily: fonts.mono, fontSize: 11, color: colors.faint, letterSpacing: 1.2, marginTop: 18, marginBottom: 8 },
  phaseTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  phaseName: { fontFamily: fonts.display, fontSize: 19, color: colors.text, letterSpacing: 0.4 },
  phaseState: { fontFamily: fonts.bodySemi, fontSize: 12 },
  phaseDesc: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, marginTop: 2 },
  gateValue: { fontFamily: fonts.displayBold, fontSize: 32, color: colors.text },
  gateNote: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginTop: 8 },
  prRow: { flexDirection: 'row', justifyContent: 'space-between' },
  prCell: { flex: 1, alignItems: 'center' },
  prValue: { fontFamily: fonts.displayBold, fontSize: 22, color: colors.text },
  prLabel: { fontFamily: fonts.body, fontSize: 10, color: colors.faint, marginTop: 2, textAlign: 'center' },
});
