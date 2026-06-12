import { useRouter } from 'expo-router';
import React from 'react';
import {
  Platform,
  SafeAreaView, ScrollView,
  StatusBar,
  StyleSheet,
  Text, TouchableOpacity,
  View
} from 'react-native';

export default function PassengerHome() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0C447C" />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Hero header */}
        <View style={styles.hero}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.greeting}>Good morning, Tunde</Text>
              <Text style={styles.heroTitle}>Where are you flying?</Text>
            </View>
            <View style={styles.avatar}>
              <Text style={styles.avatarTxt}>TA</Text>
            </View>
          </View>

          <View style={styles.pillRow}>
            <TouchableOpacity
              style={[styles.pill, styles.pillActive]}
              onPress={() => router.push('/flight-booking')}
            >
              <Text style={styles.pillTxtActive}>Flights</Text>
            </TouchableOpacity>
            <View style={styles.pill}>
              <Text style={styles.pillTxt}>Private jets</Text>
            </View>
            <View style={styles.pill}>
              <Text style={styles.pillTxt}>Helicopters</Text>
            </View>
          </View>
        </View>

        {/* Wallet card */}
        <View style={styles.body}>
          <View style={styles.walletCard}>
            <View>
              <Text style={styles.walletLabel}>Wallet balance</Text>
              <Text style={styles.walletBalance}>₦124,500</Text>
            </View>
            <View style={styles.walletPoints}>
              <Text style={styles.walletLabel}>Sterling Points</Text>
              <Text style={styles.walletPointsTxt}>2,340 pts</Text>
            </View>
          </View>

          {/* Popular routes */}
          <Text style={styles.sectionLabel}>POPULAR DOMESTIC ROUTES</Text>

          <TouchableOpacity
            style={styles.flightCard}
            activeOpacity={0.85}
            onPress={() => router.push('/flight-booking')}
          >
            <View style={styles.routeRow}>
              <View style={styles.airport}>
                <Text style={styles.code}>LOS</Text>
                <Text style={styles.city}>Lagos</Text>
              </View>
              <View style={styles.mid}>
                <Text style={styles.dur}>1h 05m</Text>
                <View style={styles.line} />
                <Text style={styles.plane}>✈</Text>
              </View>
              <View style={styles.airport}>
                <Text style={styles.code}>ABV</Text>
                <Text style={styles.city}>Abuja</Text>
              </View>
            </View>
            <View style={styles.metaRow}>
              <Text style={styles.timeTxt}>07:30 – 08:35</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeTxt}>Air Peace</Text>
              </View>
              <Text style={styles.priceTxt}>₦45,000</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.flightCard}
            activeOpacity={0.85}
            onPress={() => router.push('/flight-booking')}
          >
            <View style={styles.routeRow}>
              <View style={styles.airport}>
                <Text style={styles.code}>LOS</Text>
                <Text style={styles.city}>Lagos</Text>
              </View>
              <View style={styles.mid}>
                <Text style={styles.dur}>1h 20m</Text>
                <View style={styles.line} />
                <Text style={styles.plane}>✈</Text>
              </View>
              <View style={styles.airport}>
                <Text style={styles.code}>PHC</Text>
                <Text style={styles.city}>Port Harcourt</Text>
              </View>
            </View>
            <View style={styles.metaRow}>
              <Text style={styles.timeTxt}>10:00 – 11:20</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeTxt}>Ibom Air</Text>
              </View>
              <Text style={styles.priceTxt}>₦38,500</Text>
            </View>
          </TouchableOpacity>

          {/* Quick actions */}
          <Text style={styles.sectionLabel}>QUICK ACTIONS</Text>
          <View style={styles.quickGrid}>
            <TouchableOpacity style={styles.quickCard} activeOpacity={0.85}>
              <Text style={styles.quickIcon}>🚗</Text>
              <Text style={styles.quickTxt}>Book a ride</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickCard} activeOpacity={0.85}>
              <Text style={styles.quickIcon}>💎</Text>
              <Text style={styles.quickTxt}>Concierge</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickCard} activeOpacity={0.85}>
              <Text style={styles.quickIcon}>🧾</Text>
              <Text style={styles.quickTxt}>My bookings</Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>

      {/* Bottom nav */}
      <View style={styles.bottomNav}>
        <View style={styles.navItem}>
          <Text style={[styles.navIcon, styles.navIconActive]}>✈</Text>
          <Text style={[styles.navTxt, styles.navTxtActive]}>Home</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navIcon}>🚗</Text>
          <Text style={styles.navTxt}>Rides</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navIcon}>🧾</Text>
          <Text style={styles.navTxt}>Bookings</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navTxt}>Profile</Text>
        </View>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7F4',
    paddingTop: Platform.OS === 'android' ? 24 : 0,
  },
  hero: {
    backgroundColor: '#0C447C',
    padding: 20,
    paddingBottom: 24,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  greeting: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.75)',
    marginBottom: 2,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '500',
    color: 'white',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarTxt: {
    fontSize: 13,
    fontWeight: '500',
    color: 'white',
  },
  pillRow: {
    flexDirection: 'row',
    gap: 8,
  },
  pill: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderWidth: 0.5,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  pillActive: {
    backgroundColor: 'white',
    borderColor: 'white',
  },
  pillTxt: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
  },
  pillTxtActive: {
    fontSize: 12,
    color: '#0C447C',
    fontWeight: '500',
  },
  body: {
    padding: 16,
  },
  walletCard: {
    backgroundColor: '#0C1929',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  walletLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 4,
  },
  walletBalance: {
    fontSize: 24,
    fontWeight: '500',
    color: 'white',
  },
  walletPoints: {
    alignItems: 'flex-end',
  },
  walletPointsTxt: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FAC775',
  },
  sectionLabel: {
    fontSize: 11,
    color: '#888780',
    letterSpacing: 0.5,
    marginBottom: 10,
    marginTop: 8,
  },
  flightCard: {
    backgroundColor: 'white',
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: '#D3D1C7',
    padding: 14,
    marginBottom: 10,
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  airport: {
    alignItems: 'center',
  },
  code: {
    fontSize: 22,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  city: {
    fontSize: 11,
    color: '#888780',
  },
  mid: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  dur: {
    fontSize: 10,
    color: '#B4B2A9',
    marginBottom: 4,
  },
  line: {
    height: 0.5,
    backgroundColor: '#D3D1C7',
    width: '100%',
    marginBottom: 4,
  },
  plane: {
    fontSize: 14,
    color: '#185FA5',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeTxt: {
    fontSize: 12,
    color: '#5F5E5A',
  },
  badge: {
    backgroundColor: '#E6F1FB',
    borderRadius: 20,
    paddingVertical: 3,
    paddingHorizontal: 10,
  },
  badgeTxt: {
    fontSize: 10,
    color: '#0C447C',
    fontWeight: '500',
  },
  priceTxt: {
    fontSize: 16,
    fontWeight: '500',
    color: '#185FA5',
  },
  quickGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  quickCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: '#D3D1C7',
    paddingVertical: 16,
    alignItems: 'center',
    gap: 6,
  },
  quickIcon: {
    fontSize: 24,
  },
  quickTxt: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  bottomNav: {
    flexDirection: 'row',
    borderTopWidth: 0.5,
    borderTopColor: '#D3D1C7',
    backgroundColor: 'white',
    paddingTop: 8,
    paddingBottom: Platform.OS === 'ios' ? 24 : 10,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  navIcon: {
    fontSize: 20,
    color: '#B4B2A9',
  },
  navIconActive: {
    color: '#185FA5',
  },
  navTxt: {
    fontSize: 10,
    color: '#B4B2A9',
  },
  navTxtActive: {
    color: '#185FA5',
    fontWeight: '500',
  },
});