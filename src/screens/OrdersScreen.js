import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, TextInput } from 'react-native';
import { colors, fonts } from '../theme';
import { orders } from '../data';
import { Card, TierBadge, StatusPill, Mono, SectionTitle } from '../components';

const FILTERS = ['All', 'On Track', 'At Risk', 'Delayed', 'Delivered'];

export default function OrdersScreen({ onOpenOrder }) {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');

  const list = useMemo(() => {
    let l = orders;
    if (filter !== 'All') l = l.filter((o) => o.status === filter);
    const q = query.trim().toLowerCase();
    if (q) {
      l = l.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.product.toLowerCase().includes(q) ||
          o.sku.toLowerCase().includes(q)
      );
    }
    return l;
  }, [filter, query]);

  return (
    <View style={st.wrap}>
      <SectionTitle right={`${list.length} of ${orders.length}`}>Orders</SectionTitle>
      <TextInput
        style={st.search}
        placeholder="Search PO, SKU, product…"
        placeholderTextColor={colors.faint}
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
      />
      <View style={st.filterRow}>
        {FILTERS.map((f) => (
          <Pressable key={f} onPress={() => setFilter(f)} style={[st.filterChip, filter === f && st.filterChipOn]}>
            <Text style={[st.filterText, filter === f && st.filterTextOn]}>{f}</Text>
          </Pressable>
        ))}
      </View>
      <FlatList
        data={list}
        keyExtractor={(o) => o.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 90 }}
        renderItem={({ item: o }) => (
          <Pressable onPress={() => onOpenOrder(o)}>
            <Card>
              <View style={st.rowBetween}>
                <Mono style={{ color: colors.text, fontSize: 13 }}>{o.id}</Mono>
                <StatusPill status={o.status} />
              </View>
              <Text style={st.product}>{o.product}</Text>
              <Text style={st.subline}>
                {o.sku} · {o.qty.toLocaleString()} units
              </Text>
              <View style={[st.rowBetween, { marginTop: 10 }]}>
                <TierBadge tier={o.tier} small />
                <Mono>ETA {o.eta}</Mono>
              </View>
              <Text style={st.route} numberOfLines={1}>
                {o.origin} → {o.destination}
              </Text>
            </Card>
          </Pressable>
        )}
        ListEmptyComponent={<Text style={st.empty}>No orders match.</Text>}
      />
    </View>
  );
}

const st = StyleSheet.create({
  wrap: { flex: 1, paddingHorizontal: 14 },
  search: {
    backgroundColor: colors.panelAlt, borderColor: colors.border, borderWidth: 1,
    borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9,
    color: colors.text, fontFamily: fonts.body, fontSize: 14, marginBottom: 8,
  },
  filterRow: { flexDirection: 'row', gap: 6, marginBottom: 10, flexWrap: 'wrap' },
  filterChip: {
    borderWidth: 1, borderColor: colors.border, borderRadius: 999,
    paddingHorizontal: 11, paddingVertical: 4, backgroundColor: colors.panelAlt,
  },
  filterChipOn: { borderColor: colors.accent, backgroundColor: colors.accent + '22' },
  filterText: { fontFamily: fonts.bodyMedium, fontSize: 12, color: colors.muted },
  filterTextOn: { color: colors.accent },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  product: { fontFamily: fonts.bodySemi, fontSize: 16, color: colors.text, marginTop: 8 },
  subline: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, marginTop: 2 },
  route: { fontFamily: fonts.body, fontSize: 12, color: colors.faint, marginTop: 8 },
  empty: { fontFamily: fonts.body, color: colors.faint, textAlign: 'center', marginTop: 40 },
});
