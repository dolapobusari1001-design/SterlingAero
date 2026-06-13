import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Modal,
    Platform,
    SafeAreaView, ScrollView,
    StatusBar,
    StyleSheet,
    Text, TouchableOpacity,
    View
} from 'react-native';

export default function LiveTracking() {
  const router = useRouter();
  const [eta, setEta] = useState(8);
  const [sosModal, setSosModal] = useState(false);
  const [sosSent, setSosSent] = useState(false);

  // Simulate ETA counting down
  useEffect(() => {
    const interval = setInterval(() => {
      setEta(prev => (prev > 1 ? prev - 1 : prev));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleSOS = () => {
    setSosModal(false);
    setSosSent(true);
    setTimeout(() => setSosSent(false), 4000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0C447C" />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.hero}>
          <View style={styles.heroTop}>
            <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>
            <View style={{ flex: 1 }}>
              <Text style={styles.heroTitle}>Your trip is live</Text>
              <Text style={styles.heroSub}>Driver en route · {eta} min away</Text>
            </View>
            <View style={styles.activeBadge}>
              <Text style={styles.activeBadgeTxt}>ACTIVE</Text>
            </View>
          </View>
        </View>

        <View style={styles.body}>

          {/* Map placeholder */}
          <View style={styles.mapBlock}>
            <View style={styles.mapDashedLine} />
            <View style={[styles.mapPin, styles.pinHome]}>
              <Text style={styles.pinEmoji}>🏠</Text>
            </View>
            <View style={[styles.mapPin, styles.pinDriver]}>
              <Text style={styles.pinEmoji}>🚗</Text>
            </View>
            <View style={[styles.mapPin, styles.pinAirport]}>
              <Text style={styles.pinEmoji}>✈️</Text>
            </View>
            <Text style={[styles.mapLabel, styles.labelHome]}>Your home</Text>
            <Text style={[styles.mapLabel, styles.labelDriver]}>Driver</Text>
            <Text style={[styles.mapLabel, styles.labelAirport]}>Airport</Text>
          </View>

          {/* Driver card */}
          <View style={styles.driverCard}>
            <View style={styles.driverAvatar}>
              <Text style={styles.driverAvatarTxt}>EO</Text>
            </View>
            <View style={styles.driverInfo}>
              <Text style={styles.driverName}>Emeka Okonkwo</Text>
              <Text style={styles.driverSub}>Toyota Prado · KJA-821-AA · VIP</Text>
              <Text style={styles.driverStars}>★★★★★ <Text style={styles.driverRating}>4.9</Text></Text>
            </View>
            <View style={styles.etaChip}>
              <Text style={styles.etaTxt}>⏱ {eta} min</Text>
            </View>
          </View>

          {/* Call / Message / Share */}
          <View style={styles.callRow}>
            <TouchableOpacity style={styles.callBtn} activeOpacity={0.85}>
              <Text style={styles.callIcon}>📞</Text>
              <Text style={styles.callTxt}>Call driver</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.callBtn} activeOpacity={0.85}>
              <Text style={styles.callIcon}>💬</Text>
              <Text style={styles.callTxt}>Message</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.callBtn} activeOpacity={0.85}>
              <Text style={styles.callIcon}>📤</Text>
              <Text style={styles.callTxt}>Share trip</Text>
            </TouchableOpacity>
          </View>

          {/* Flight status notification */}
          <View style={styles.notif}>
            <Text style={styles.notifIcon}>✈️</Text>
            <Text style={styles.notifTxt}>
              Flight <Text style={styles.notifBold}>AP401</Text> is on time. Lands 08:35. Arrival driver notified — waiting at hall B.
            </Text>
          </View>

          {/* Route track */}
          <View style={styles.routeTrack}>
            <View style={styles.rtRow}>
              <View style={[styles.dot, styles.dotGreen]} />
              <View style={styles.rtTextWrap}>
                <Text style={styles.rtTxt}>15 Bourdillon Rd, Ikoyi</Text>
                <Text style={styles.rtSub}>Pickup — 07:00</Text>
              </View>
            </View>
            <View style={styles.vline} />
            <View style={styles.rtRow}>
              <View style={[styles.dot, styles.dotBlue]} />
              <View style={styles.rtTextWrap}>
                <Text style={styles.rtTxt}>Murtala Muhammed Intl</Text>
                <Text style={styles.rtSub}>Drop-off — 07:45</Text>
              </View>
            </View>
            <View style={styles.vline} />
            <View style={styles.rtRow}>
              <View style={[styles.dot, styles.dotAmber]} />
              <View style={styles.rtTextWrap}>
                <Text style={styles.rtTxt}>Arrival pickup — Abuja</Text>
                <Text style={styles.rtSub}>Driver at hall · flight tracked</Text>
              </View>
            </View>
          </View>

          {/* SOS button */}
          <TouchableOpacity
            style={styles.sosBtn}
            onPress={() => setSosModal(true)}
            activeOpacity={0.85}
          >
            <Text style={styles.sosIcon}>⚠️</Text>
            <Text style={styles.sosTxt}>SOS — emergency alert</Text>
          </TouchableOpacity>

          {sosSent && (
            <View style={styles.sosConfirm}>
              <Text style={styles.sosConfirmIcon}>✓</Text>
              <Text style={styles.sosConfirmTxt}>
                Alert sent to Sterling Aero operations and your trusted contact with your live location.
              </Text>
            </View>
          )}

        </View>
      </ScrollView>

      {/* SOS confirmation modal */}
      <Modal
        visible={sosModal}
        transparent
        animationType="fade"
        onRequestClose={() => setSosModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalIcon}>⚠️</Text>
            <Text style={styles.modalTitle}>Send SOS alert?</Text>
            <Text style={styles.modalBody}>
              This will immediately notify Sterling Aero's operations team and your trusted contact with your live GPS location and trip details.
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalCancel}
                onPress={() => setSosModal(false)}
                activeOpacity={0.85}
              >
                <Text style={styles.modalCancelTxt}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalConfirm}
                onPress={handleSOS}
                activeOpacity={0.85}
              >
                <Text style={styles.modalConfirmTxt}>Send alert</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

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
    padding: 16,
    paddingBottom: 20,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 18,
    color: 'white',
  },
  heroTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: 'white',
  },
  heroSub: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  activeBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  activeBadgeTxt: {
    fontSize: 10,
    fontWeight: '500',
    color: 'white',
  },
  body: {
    padding: 16,
  },

  // Map
  mapBlock: {
    height: 160,
    backgroundColor: '#E6F1FB',
    borderRadius: 14,
    marginBottom: 14,
    position: 'relative',
    overflow: 'hidden',
  },
  mapDashedLine: {
    position: 'absolute',
    top: 70,
    left: 40,
    right: 40,
    height: 1,
    borderTopWidth: 1,
    borderColor: '#85B7EB',
    borderStyle: 'dashed',
    transform: [{ rotate: '-8deg' }],
  },
  mapPin: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  pinHome: { left: 20, top: 95 },
  pinDriver: { left: 140, top: 55, backgroundColor: '#0C447C' },
  pinAirport: { right: 20, top: 25 },
  pinEmoji: { fontSize: 16 },
  mapLabel: {
    position: 'absolute',
    fontSize: 10,
    fontWeight: '500',
    backgroundColor: 'rgba(255,255,255,0.85)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  labelHome: { left: 10, top: 134, color: '#27500A' },
  labelDriver: { left: 122, top: 94, color: '#042C53' },
  labelAirport: { right: 12, top: 64, color: '#0C447C' },

  // Driver card
  driverCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'white',
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: '#D3D1C7',
    padding: 14,
    marginBottom: 12,
  },
  driverAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#B5D4F4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  driverAvatarTxt: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0C447C',
  },
  driverInfo: { flex: 1 },
  driverName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  driverSub: {
    fontSize: 11,
    color: '#888780',
    marginTop: 2,
  },
  driverStars: {
    fontSize: 12,
    color: '#BA7517',
    marginTop: 3,
  },
  driverRating: {
    color: '#888780',
  },
  etaChip: {
    backgroundColor: '#EAF3DE',
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  etaTxt: {
    fontSize: 12,
    fontWeight: '500',
    color: '#27500A',
  },

  // Call row
  callRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  callBtn: {
    flex: 1,
    backgroundColor: 'white',
    borderWidth: 0.5,
    borderColor: '#D3D1C7',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    gap: 4,
  },
  callIcon: {
    fontSize: 18,
  },
  callTxt: {
    fontSize: 11,
    color: '#5F5E5A',
  },

  // Notification
  notif: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: '#FAEEDA',
    borderWidth: 0.5,
    borderColor: '#EF9F27',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  notifIcon: {
    fontSize: 16,
  },
  notifTxt: {
    flex: 1,
    fontSize: 12,
    color: '#412402',
    lineHeight: 18,
  },
  notifBold: {
    fontWeight: '700',
  },

  // Route track
  routeTrack: {
    backgroundColor: 'white',
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#D3D1C7',
    padding: 14,
    marginBottom: 16,
  },
  rtRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 3,
  },
  dotGreen: { backgroundColor: '#639922' },
  dotBlue: { backgroundColor: '#185FA5' },
  dotAmber: { backgroundColor: '#BA7517' },
  vline: {
    width: 1,
    height: 14,
    backgroundColor: '#D3D1C7',
    marginLeft: 4.5,
    marginVertical: 2,
  },
  rtTextWrap: { flex: 1 },
  rtTxt: {
    fontSize: 13,
    color: '#1A1A1A',
  },
  rtSub: {
    fontSize: 11,
    color: '#888780',
    marginTop: 1,
  },

  // SOS
  sosBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#FCEBEB',
    borderWidth: 0.5,
    borderColor: '#F09595',
    borderRadius: 12,
    padding: 14,
    marginBottom: 30,
  },
  sosIcon: {
    fontSize: 16,
  },
  sosTxt: {
    fontSize: 14,
    fontWeight: '500',
    color: '#791F1F',
  },
  sosConfirm: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: '#EAF3DE',
    borderWidth: 0.5,
    borderColor: '#97C459',
    borderRadius: 12,
    padding: 12,
    marginTop: -18,
    marginBottom: 30,
  },
  sosConfirmIcon: {
    fontSize: 14,
    color: '#27500A',
    fontWeight: '700',
  },
  sosConfirmTxt: {
    flex: 1,
    fontSize: 12,
    color: '#173404',
    lineHeight: 18,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    width: '100%',
    alignItems: 'center',
  },
  modalIcon: {
    fontSize: 36,
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  modalBody: {
    fontSize: 13,
    color: '#888780',
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  modalCancel: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D3D1C7',
    borderRadius: 12,
    padding: 13,
    alignItems: 'center',
  },
  modalCancelTxt: {
    fontSize: 14,
    fontWeight: '500',
    color: '#5F5E5A',
  },
  modalConfirm: {
    flex: 1,
    backgroundColor: '#791F1F',
    borderRadius: 12,
    padding: 13,
    alignItems: 'center',
  },
  modalConfirmTxt: {
    fontSize: 14,
    fontWeight: '500',
    color: 'white',
  },
});