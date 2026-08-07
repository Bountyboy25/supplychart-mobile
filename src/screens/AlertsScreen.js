import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { colors, fonts } from '../theme';
import { alerts as seed } from '../data';
import { Card, Mono, SectionTitle } from '../components';

const sevColor = { high: colors.bad, med: colors.warn, low: colors.accent };

// Rule-based threshold alerts — ML deferred until validated history exists.
export default function AlertsScreen() {
  const [alerts, setAlerts] = useState(seed);
  const ack = (id) => setAlerts((a) => a.map((x) => (x.id === id ? { ...x, ack: true } : x)));
  const open = alerts.filter((a) => !a.ack).length;

  return (
    <View style={st.wrap}>
      <SectionTitle right={`${open} open`}>Alerts</SectionTitle>
      <Text style={st.note}>Rule-based thresholds · no black-box scoring</Text>
      <FlatList
        data={alerts}
        keyExtractor={(a) => a.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 90 }}
        renderItem={({ item: a }) => (
          <Card style={a.ack && { opacity: 0.55 }}>
            <View style={st.top}>
              <View style={[st.sev, { backgroundColor: sevColor[a.severity] + '22', borderColor: sevColor[a.severity] + '66' }]}>
                <Text style={[st.sevText, { color: sevColor[a.severity] }]}>{a.severity.toUpperCase()}</Text>
              </View>
              <Mono style={{ fontSize: 10 }}>{a.time}</Mono>
            </View>
            <Text style={st.rule}>{a.rule}</Text>
            <Text style={st.msg}>{a.message}</Text>
            <View style={st.bottom}>
              <Mono style={{ color: colors.accent }}>{a.order}</Mono>
              {a.ack ? (
                <Text style={st.acked}>Acknowledged</Text>
              ) : (
                <Pressable style={st.ackBtn} onPress={() => ack(a.id)}>
                  <Text style={st.ackText}>Acknowledge</Text>
                </Pressable>
              )}
            </View>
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
  sev: { borderWidth: 1, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2 },
  sevText: { fontFamily: fonts.mono, fontSize: 10, letterSpacing: 1 },
  rule: { fontFamily: fonts.bodySemi, fontSize: 15, color: colors.text, marginTop: 8 },
  msg: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, marginTop: 3, lineHeight: 18 },
  bottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  ackBtn: {
    borderColor: colors.accent + '66', borderWidth: 1, borderRadius: 8,
    paddingHorizontal: 12, paddingVertical: 5, backgroundColor: colors.accent + '15',
  },
  ackText: { fontFamily: fonts.bodyMedium, fontSize: 12, color: colors.accent },
  acked: { fontFamily: fonts.body, fontSize: 12, color: colors.faint },
});
