import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    Platform,
    SafeAreaView, ScrollView,
    StatusBar,
    StyleSheet,
    Text, TouchableOpacity,
    View
} from 'react-native';

export default function DriverHome() {
  const router = useRouter();
  const [online, setOnline] = useState(false);
  const [tripRequest, setTripRequest] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const requestTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Simulate receiving a trip request a few seconds after going online
  useEffect(() => {
    if (online) {
      requestTimeoutRef.current = setTimeout(() => {
        setTripRequest(true);
        setCountdown(60);
      }, 4000);
    } else {
      setTripRequest(false);
      if (requestTimeoutRef.current) clearTimeout(requestTimeoutRef.current);
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (requestTimeoutRef.current) clearTimeout(requestTimeoutRef.current);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [online]);

  // Countdown timer for trip request
  useEffect(() => {
    if (tripRequest) {
      timerRef.current = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            setTripRequest(false);
            if (timerRef.current) clearInterval(timerRef.current);
            return 60;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [tripRequest]);

  const handleAccept = () => {
    setTripRequest(false);
    if (timerRef.current) clearInterval(timerRef.current);
    alert('Trip accepted! Navigation screen coming soon.');
  };

  const handleDecline = () => {
    setTripRequest(false);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0C1929" />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.hero}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.greeting}>Welcome back</Text>
              <Text style={styles.heroTitle}>Emeka Okonkwo</Text>
              <Text style={styles.heroSub}>Toyota Prado · KJA-821-AA · Premium</Text>
            </View>
            <View style={styles.avatar}>
              <Text style={styles.avatarTxt}>EO</Text>
            </View>
          </View>

          {/* Online/Offline toggle */}
          <TouchableOpacity
            style={[styles.toggleCard, online ? styles.toggleOn : styles.toggleOff]}
            onPress={() => setOnline(!online)}
            activeOpacity={0.85}
          >
            <View style={styles.toggleLeft}>
              <View style={[styles.statusDot, online ? styles.dotOn : styles.dotOff]} />
              <View>
                <Text style={styles.toggleTitle}>
                  {online ? "You're online" : "You're offline"}
                </Text>
                <Text style={styles.toggleSub}>
                  {online ? 'Receiving trip requests' : 'Tap to start receiving trips'}
                </Text>
              </View>
            </View>
            <View style={[styles.switchTrack, online && styles.switchTrackOn]}>
              <View style={[styles.switchThumb, online && styles.switchThumbOn]} />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.body}>

          {/* Trip request card */}
          {tripRequest && (
            <View style={styles.requestCard}>
              <View style={styles.requestHeader}>
                <Text style={styles.requestBell}>🔔</Text>
                <Text style={styles.requestTitle}>New trip request</Text>
                <View style={styles.countdownBadge}>
                  <Text style={styles.countdownTxt}>{countdown}s</Text>
                </View>
              </View>

              <View style={styles.requestBody}>
                <View style={styles.requestRow}>
                  <Text style={styles.requestLabel}>Passenger</Text>
                  <Text style={styles.requestVal}>Tunde Adeyemi</Text>
                </View>
                <View style={styles.requestRow}>
                  <Text style={styles.requestLabel}>Pickup</Text>
                  <Text style={styles.requestVal}>15 Bourdillon Rd, Ikoyi</Text>
                </View>
                <View style={styles.requestRow}>
                  <Text style={styles.requestLabel}>Drop-off</Text>
                  <Text style={styles.requestVal}>Murtala Muhammed Intl</Text>
                </View>
                <View style={styles.requestRow}>
                  <Text style={styles.requestLabel}>Flight</Text>
                  <Text style={styles.requestVal}>AP401 · 08:35</Text>
                </View>
                <View style={styles.requestRow}>
                  <Text style={styles.requestLabel}>Tier</Text>
                  <View style={styles.tierBadge}>
                    <Text style={styles.tierBadgeTxt}>PREMIUM</Text>
                  </View>
                </View>
                <View style={styles.requestRow}>
                  <Text style={styles.requestLabel}>Estimated earning</Text>
                  <Text style={styles.requestEarning}>₦12,000</Text>
                </View>
              </View>

              <View style={styles.requestActions}>
                <TouchableOpacity style={styles.declineBtn} onPress={handleDecline} activeOpacity={0.85}>
                  <Text style={styles.declineTxt}>Decline</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.acceptBtn} onPress={handleAccept} activeOpacity={0.85}>
                  <Text style={styles.acceptTxt}>Accept trip</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {!tripRequest && online && (
            <View style={styles.waitingCard}>
              <Text style={styles.waitingIcon}>📡</Text>
              <Text style={styles.waitingTitle}>Looking for trips nearby...</Text>
              <Text style={styles.waitingSub}>Stay online to receive requests matching your Premium vehicle</Text>
            </View>
          )}

          {!online && (
            <View style={styles.waitingCard}>
              <Text style={styles.waitingIcon}>💤</Text>
              <Text style={styles.waitingTitle}>You're currently offline</Text>
              <Text style={styles.waitingSub}>Go online to start receiving trip requests from passengers</Text>
            </View>
          )}

          {/* Earnings summary */}
          <Text style={styles.sectionLabel}>EARNINGS</Text>
          <View style={styles.earningsRow}>
            <View style={styles.earningsCard}>
              <Text style={styles.earningsLabel}>Today</Text>
              <Text style={styles.earningsVal}>₦24,000</Text>
              <Text style={styles.earningsTrips}>3 trips</Text>
            </View>
            <View style={styles.earningsCard}>
              <Text style={styles.earningsLabel}>This week</Text>
              <Text style={styles.earningsVal}>₦168,000</Text>
              <Text style={styles.earningsTrips}>21 trips</Text>
            </View>
          </View>

          {/* Upcoming schedule */}
          <Text style={styles.sectionLabel}>UPCOMING SCHEDULE</Text>
          <View style={styles.scheduleCard}>
            <View style={styles.scheduleTime}>
              <Text style={styles.scheduleTimeTxt}>2:30 PM</Text>
              <Text style={styles.scheduleDateTxt}>Today</Text>
            </View>
            <View style={styles.scheduleDivider} />
            <View style={styles.scheduleDetails}>
              <Text style={styles.scheduleName}>Adaeze Obi</Text>
              <Text style={styles.scheduleRoute}>Lekki Phase 1 → MMA Airport</Text>
              <View style={styles.tierBadgeSmall}>
                <Text style={styles.tierBadgeSmallTxt}>PREMIUM</Text>
              </View>
            </View>
          </View>

          {/* Quick links */}
          <Text style={styles.sectionLabel}>QUICK ACTIONS</Text>
          <View style={styles.quickGrid}>
            <TouchableOpacity style={styles.quickCard} activeOpacity={0.85}>
              <Text style={styles.quickIcon}>💰</Text>
              <Text style={styles.quickTxt}>Earnings</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickCard} activeOpacity={0.85}>
              <Text style={styles.quickIcon}>⭐</Text>
              <Text style={styles.quickTxt}>Ratings</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickCard} activeOpacity={0.85}>
              <Text style={styles.quickIcon}>🪪</Text>
              <Text style={styles.quickTxt}>Documents</Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>

      {/* Bottom nav */}
      <View style={styles.bottomNav}>
        <View style={styles.navItem}>
          <Text style={[styles.navIcon, styles.navIconActive]}>🏠</Text>
          <Text style={[styles.navTxt, styles.navTxtActive]}>Home</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navIcon}>🧭</Text>
          <Text style={styles.navTxt}>Trips</Text>
        </View>
        <View style={styles.navItem}>
          <Text style={styles.navIcon}>💰</Text>
          <Text style={styles.navTxt}>Earnings</Text>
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
    backgroundColor: '#0C1929',
    padding: 20,
    paddingBottom: 20,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 18,
  },
  greeting: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 2,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: '500',
    color: 'white',
  },
  heroSub: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.4)',
    marginTop: 2,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(99,153,34,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarTxt: {
    fontSize: 13,
    fontWeight: '500',
    color: '#97C459',
  },
  toggleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
  },
  toggleOn: {
    backgroundColor: 'rgba(99,153,34,0.12)',
    borderColor: 'rgba(99,153,34,0.4)',
  },
  toggleOff: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderColor: 'rgba(255,255,255,0.1)',
  },
  toggleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  dotOn: { backgroundColor: '#97C459' },
  dotOff: { backgroundColor: '#5F5E5A' },
  toggleTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: 'white',
  },
  toggleSub: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.45)',
    marginTop: 1,
  },
  switchTrack: {
    width: 44,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.15)',
    padding: 3,
  },
  switchTrackOn: {
    backgroundColor: '#639922',
  },
  switchThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'white',
  },
  switchThumbOn: {
    transform: [{ translateX: 18 }],
  },
  body: {
    padding: 16,
  },
  sectionLabel: {
    fontSize: 11,
    color: '#888780',
    letterSpacing: 0.5,
    marginBottom: 10,
    marginTop: 12,
  },

  // Trip request card
  requestCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#185FA5',
    padding: 16,
    marginBottom: 4,
  },
  requestHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  requestBell: {
    fontSize: 18,
  },
  requestTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1A1A1A',
    flex: 1,
  },
  countdownBadge: {
    backgroundColor: '#FCEBEB',
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  countdownTxt: {
    fontSize: 12,
    fontWeight: '500',
    color: '#791F1F',
  },
  requestBody: {
    backgroundColor: '#F8F7F4',
    borderRadius: 10,
    padding: 12,
    gap: 8,
    marginBottom: 12,
  },
  requestRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  requestLabel: {
    fontSize: 12,
    color: '#888780',
  },
  requestVal: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1A1A1A',
    flexShrink: 1,
    textAlign: 'right',
  },
  requestEarning: {
    fontSize: 16,
    fontWeight: '500',
    color: '#185FA5',
  },
  tierBadge: {
    backgroundColor: '#E6F1FB',
    borderRadius: 20,
    paddingVertical: 3,
    paddingHorizontal: 10,
  },
  tierBadgeTxt: {
    fontSize: 10,
    fontWeight: '500',
    color: '#0C447C',
  },
  requestActions: {
    flexDirection: 'row',
    gap: 10,
  },
  declineBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D3D1C7',
    borderRadius: 12,
    padding: 13,
    alignItems: 'center',
  },
  declineTxt: {
    fontSize: 14,
    fontWeight: '500',
    color: '#5F5E5A',
  },
  acceptBtn: {
    flex: 1,
    backgroundColor: '#639922',
    borderRadius: 12,
    padding: 13,
    alignItems: 'center',
  },
  acceptTxt: {
    fontSize: 14,
    fontWeight: '500',
    color: 'white',
  },

  // Waiting card
  waitingCard: {
    backgroundColor: 'white',
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: '#D3D1C7',
    padding: 24,
    alignItems: 'center',
  },
  waitingIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  waitingTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1A1A1A',
    marginBottom: 4,
    textAlign: 'center',
  },
  waitingSub: {
    fontSize: 12,
    color: '#888780',
    textAlign: 'center',
    lineHeight: 18,
  },

  // Earnings
  earningsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  earningsCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: '#D3D1C7',
    padding: 14,
  },
  earningsLabel: {
    fontSize: 11,
    color: '#888780',
    marginBottom: 4,
  },
  earningsVal: {
    fontSize: 20,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  earningsTrips: {
    fontSize: 11,
    color: '#639922',
    marginTop: 2,
  },

  // Schedule
  scheduleCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: '#D3D1C7',
    padding: 14,
    alignItems: 'center',
    gap: 12,
  },
  scheduleTime: {
    alignItems: 'center',
    minWidth: 56,
  },
  scheduleTimeTxt: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  scheduleDateTxt: {
    fontSize: 10,
    color: '#888780',
    marginTop: 2,
  },
  scheduleDivider: {
    width: 0.5,
    height: 36,
    backgroundColor: '#D3D1C7',
  },
  scheduleDetails: {
    flex: 1,
    gap: 4,
  },
  scheduleName: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  scheduleRoute: {
    fontSize: 12,
    color: '#888780',
  },
  tierBadgeSmall: {
    backgroundColor: '#E6F1FB',
    borderRadius: 20,
    paddingVertical: 2,
    paddingHorizontal: 8,
    alignSelf: 'flex-start',
    marginTop: 2,
  },
  tierBadgeSmallTxt: {
    fontSize: 9,
    fontWeight: '500',
    color: '#0C447C',
  },

  // Quick actions
  quickGrid: {
    flexDirection: 'row',
    gap: 10,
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

  // Bottom nav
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
    color: '#639922',
  },
  navTxt: {
    fontSize: 10,
    color: '#B4B2A9',
  },
  navTxtActive: {
    color: '#639922',
    fontWeight: '500',
  },
});