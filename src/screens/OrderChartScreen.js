import React from 'react';
import { View, Text, StyleSheet, Modal, ScrollView, Pressable } from 'react-native';
import { colors, fonts, tiers } from '../theme';
import { Card, TierBadge, StatusPill, Mono } from '../components';

// The Order Chart — one shared record, every tier writes to the same timeline.
export default function OrderChartScreen({ order, onClose }) {
  if (!order) return null;
  return (
    <Modal visible={!!order} animationType="slide" transparent onRequestClose={onClose}>
      <View style={st.backdrop}>
        <View style={st.sheet}>
          <View style={st.handle} />
          <View style={st.header}>
            <View>
              <Mono style={{ color: colors.text, fontSize: 14 }}>{order.id}</Mono>
              <Text style={st.title}>{order.product}</Text>
              <Text style={st.sub}>
                {order.sku} · {order.qty.toLocaleString()} units · updated {order.updated}
              </Text>
            </View>
            <StatusPill status={order.status} />
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>
            <Card style={{ backgroundColor: colors.panelAlt }}>
              <Text style={st.routeLabel}>ROUTE</Text>
              <Text style={st.route}>{order.origin}</Text>
              <Text style={st.routeArrow}>↓</Text>
              <Text style={st.route}>{order.destination}</Text>
              <Mono style={{ marginTop: 8 }}>ETA {order.eta}</Mono>
            </Card>

            <Text style={st.tlHeader}>CROSS-TIER TIMELINE</Text>
            {order.timeline.map((ev, i) => {
              const t = tiers[ev.tier];
              const last = i === order.timeline.length - 1;
              return (
                <View key={i} style={st.tlRow}>
                  <View style={st.tlRail}>
                    <View style={[st.tlDot, { backgroundColor: t.color }]} />
                    {!last && <View style={st.tlLine} />}
                  </View>
                  <View style={st.tlBody}>
                    <View style={st.tlTop}>
                      <TierBadge tier={ev.tier} small />
                      <Mono style={{ fontSize: 10 }}>{ev.time}</Mono>
                    </View>
                    <Text style={st.tlEvent}>{ev.event}</Text>
                    <Text style={st.tlDetail}>{ev.detail}</Text>
                    <View style={st.tlMeta}>
                      <Text style={[st.tlSource, ev.source.includes('Manual') && { color: colors.warn }]}>
                        {ev.source}
                      </Text>
                      {ev.doc ? <Text style={st.tlDoc}>📎 {ev.doc}</Text> : null}
                    </View>
                  </View>
                </View>
              );
            })}
          </ScrollView>

          <Pressable style={st.closeBtn} onPress={onClose}>
            <Text style={st.closeText}>Close Chart</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const st = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: '#000A', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.bg, borderTopLeftRadius: 20, borderTopRightRadius: 20,
    borderColor: colors.border, borderWidth: 1, maxHeight: '92%',
    paddingHorizontal: 16, paddingTop: 8,
  },
  handle: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: colors.border, marginBottom: 10 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  title: { fontFamily: fonts.display, fontSize: 24, color: colors.text, letterSpacing: 0.4, marginTop: 2 },
  sub: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginTop: 2 },
  routeLabel: { fontFamily: fonts.mono, fontSize: 10, color: colors.faint, marginBottom: 6, letterSpacing: 1 },
  route: { fontFamily: fonts.bodyMedium, fontSize: 14, color: colors.text },
  routeArrow: { color: colors.faint, fontSize: 12, marginVertical: 2 },
  tlHeader: { fontFamily: fonts.mono, fontSize: 11, color: colors.faint, letterSpacing: 1.2, marginVertical: 10 },
  tlRow: { flexDirection: 'row' },
  tlRail: { width: 24, alignItems: 'center' },
  tlDot: { width: 10, height: 10, borderRadius: 5, marginTop: 4 },
  tlLine: { flex: 1, width: 2, backgroundColor: colors.border, marginVertical: 2 },
  tlBody: { flex: 1, paddingBottom: 18, paddingLeft: 6 },
  tlTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  tlEvent: { fontFamily: fonts.bodySemi, fontSize: 15, color: colors.text, marginTop: 5 },
  tlDetail: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, marginTop: 1 },
  tlMeta: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 },
  tlSource: { fontFamily: fonts.mono, fontSize: 10, color: colors.good },
  tlDoc: { fontFamily: fonts.mono, fontSize: 10, color: colors.accent },
  closeBtn: {
    backgroundColor: colors.panel, borderColor: colors.border, borderWidth: 1,
    borderRadius: 12, alignItems: 'center', paddingVertical: 12, marginVertical: 10,
  },
  closeText: { fontFamily: fonts.bodySemi, fontSize: 14, color: colors.text },
});
