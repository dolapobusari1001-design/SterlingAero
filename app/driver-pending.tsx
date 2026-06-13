import { useRouter } from 'expo-router';
import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text, TouchableOpacity,
  View
} from 'react-native';

export default function DriverPending() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.body}>

        <View style={styles.iconWrap}>
          <Text style={styles.iconEmoji}>⏳</Text>
        </View>

        <Text style={styles.title}>Application submitted</Text>
        <Text style={styles.subtitle}>
          Thanks for applying to drive with Sterling Aero. We're reviewing your documents and details.
        </Text>

        <View style={styles.statusCard}>
          <View style={styles.statusRow}>
            <View style={[styles.statusDot, styles.dotDone]} />
            <Text style={styles.statusTxt}>Application received</Text>
            <Text style={styles.statusBadgeDone}>Done</Text>
          </View>
          <View style={styles.connector} />
          <View style={styles.statusRow}>
            <View style={[styles.statusDot, styles.dotActive]} />
            <Text style={styles.statusTxt}>Document &amp; identity verification</Text>
            <Text style={styles.statusBadgeActive}>In progress</Text>
          </View>
          <View style={styles.connector} />
          <View style={styles.statusRow}>
            <View style={[styles.statusDot, styles.dotPending]} />
            <Text style={[styles.statusTxt, styles.statusTxtPending]}>Vehicle inspection</Text>
            <Text style={styles.statusBadgePending}>Pending</Text>
          </View>
          <View style={styles.connector} />
          <View style={styles.statusRow}>
            <View style={[styles.statusDot, styles.dotPending]} />
            <Text style={[styles.statusTxt, styles.statusTxtPending]}>Account activated</Text>
            <Text style={styles.statusBadgePending}>Pending</Text>
          </View>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoIcon}>📩</Text>
          <Text style={styles.infoTxt}>
            Verification typically takes 24–48 hours. We'll notify you by SMS and push notification once your account is approved and you can start receiving trips.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.cta}
          onPress={() => router.push('/driver-home')}
          activeOpacity={0.85}
        >
          <Text style={styles.ctaTxt}>Back to home</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7F4',
  },
  body: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#EAF3DE',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  iconEmoji: {
    fontSize: 36,
  },
  title: {
    fontSize: 20,
    fontWeight: '500',
    color: '#1A1A1A',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: '#888780',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 28,
    paddingHorizontal: 8,
  },
  statusCard: {
    backgroundColor: 'white',
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: '#D3D1C7',
    padding: 16,
    width: '100%',
    marginBottom: 20,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  dotDone: {
    backgroundColor: '#639922',
  },
  dotActive: {
    backgroundColor: '#185FA5',
  },
  dotPending: {
    backgroundColor: '#D3D1C7',
  },
  connector: {
    width: 1,
    height: 16,
    backgroundColor: '#D3D1C7',
    marginLeft: 5.5,
  },
  statusTxt: {
    flex: 1,
    fontSize: 13,
    color: '#1A1A1A',
  },
  statusTxtPending: {
    color: '#B4B2A9',
  },
  statusBadgeDone: {
    fontSize: 10,
    fontWeight: '500',
    color: '#27500A',
    backgroundColor: '#EAF3DE',
    borderRadius: 20,
    paddingVertical: 3,
    paddingHorizontal: 8,
  },
  statusBadgeActive: {
    fontSize: 10,
    fontWeight: '500',
    color: '#0C447C',
    backgroundColor: '#E6F1FB',
    borderRadius: 20,
    paddingVertical: 3,
    paddingHorizontal: 8,
  },
  statusBadgePending: {
    fontSize: 10,
    fontWeight: '500',
    color: '#888780',
    backgroundColor: '#F0EFEA',
    borderRadius: 20,
    paddingVertical: 3,
    paddingHorizontal: 8,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#E6F1FB',
    borderRadius: 10,
    padding: 12,
    width: '100%',
    marginBottom: 24,
  },
  infoIcon: {
    fontSize: 16,
    flexShrink: 0,
  },
  infoTxt: {
    flex: 1,
    fontSize: 12,
    color: '#0C447C',
    lineHeight: 18,
  },
  cta: {
    backgroundColor: '#185FA5',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    width: '100%',
  },
  ctaTxt: {
    fontSize: 15,
    fontWeight: '500',
    color: 'white',
  },
});