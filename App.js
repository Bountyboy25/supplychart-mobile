import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, SafeAreaView, Platform, StatusBar as RNStatusBar } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts, BarlowCondensed_600SemiBold, BarlowCondensed_700Bold } from '@expo-google-fonts/barlow-condensed';
import { Barlow_400Regular, Barlow_500Medium, Barlow_600SemiBold } from '@expo-google-fonts/barlow';
import { IBMPlexMono_500Medium } from '@expo-google-fonts/ibm-plex-mono';

import { colors, fonts } from './src/theme';
import OrdersScreen from './src/screens/OrdersScreen';
import OrderChartScreen from './src/screens/OrderChartScreen';
import AlertsScreen from './src/screens/AlertsScreen';
import IntegrationsScreen from './src/screens/IntegrationsScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import { alerts } from './src/data';

const TABS = [
  { key: 'orders', label: 'Orders', icon: '▤' },
  { key: 'alerts', label: 'Alerts', icon: '◉' },
  { key: 'chain', label: 'Chain', icon: '⛓' },
  { key: 'exec', label: 'Exec', icon: '▦' },
];

export default function App() {
  const [tab, setTab] = useState('orders');
  const [openOrder, setOpenOrder] = useState(null);
  const openAlerts = alerts.filter((a) => !a.ack).length;

  const [fontsLoaded] = useFonts({
    BarlowCondensed_600SemiBold,
    BarlowCondensed_700Bold,
    Barlow_400Regular,
    Barlow_500Medium,
    Barlow_600SemiBold,
    IBMPlexMono_500Medium,
  });

  if (!fontsLoaded) {
    return <View style={st.loading} />;
  }

  return (
    <SafeAreaView style={st.safe}>
      <StatusBar style="light" />
      <View style={st.topBar}>
        <Text style={st.brand}>SUPPLYCHART</Text>
        <Text style={st.brandSub}>one chart · every tier</Text>
      </View>

      <View style={{ flex: 1 }}>
        {tab === 'orders' && <OrdersScreen onOpenOrder={setOpenOrder} />}
        {tab === 'alerts' && <AlertsScreen />}
        {tab === 'chain' && <IntegrationsScreen />}
        {tab === 'exec' && <DashboardScreen />}
      </View>

      <OrderChartScreen order={openOrder} onClose={() => setOpenOrder(null)} />

      <View style={st.tabBar}>
        {TABS.map((t) => (
          <Pressable key={t.key} style={st.tabBtn} onPress={() => setTab(t.key)}>
            <View>
              <Text style={[st.tabIcon, tab === t.key && st.tabOn]}>{t.icon}</Text>
              {t.key === 'alerts' && openAlerts > 0 && (
                <View style={st.badge}>
                  <Text style={st.badgeNum}>{openAlerts}</Text>
                </View>
              )}
            </View>
            <Text style={[st.tabLabel, tab === t.key && st.tabOn]}>{t.label}</Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const st = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 0,
  },
  loading: { flex: 1, backgroundColor: colors.bg },
  topBar: {
    flexDirection: 'row', alignItems: 'baseline', gap: 8,
    paddingHorizontal: 14, paddingTop: 10, paddingBottom: 6,
  },
  brand: { fontFamily: fonts.displayBold, fontSize: 24, color: colors.text, letterSpacing: 2 },
  brandSub: { fontFamily: fonts.mono, fontSize: 10, color: colors.faint },
  tabBar: {
    flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.border,
    backgroundColor: colors.panelAlt, paddingBottom: Platform.OS === 'ios' ? 18 : 8, paddingTop: 8,
  },
  tabBtn: { flex: 1, alignItems: 'center', gap: 2 },
  tabIcon: { fontSize: 16, color: colors.faint },
  tabLabel: { fontFamily: fonts.bodyMedium, fontSize: 11, color: colors.faint },
  tabOn: { color: colors.accent },
  badge: {
    position: 'absolute', top: -4, right: -12, backgroundColor: colors.bad,
    borderRadius: 8, minWidth: 15, height: 15, alignItems: 'center', justifyContent: 'center',
  },
  badgeNum: { fontFamily: fonts.bodySemi, fontSize: 9, color: '#fff' },
});
