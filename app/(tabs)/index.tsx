import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Platform,
  SafeAreaView, StatusBar,
  StyleSheet,
  Text, TouchableOpacity,
  View
} from 'react-native';

export default function SplashScreen() {
  const [role, setRole] = useState('passenger');
  const router = useRouter();

  const handleContinue = () => {
    if (role === 'passenger') {
      router.push('/passenger-register');
    } else {
      router.push('/driver-register');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0C1929" />

      <View style={styles.logoBlock}>
        <View style={styles.logoRing}>
          <View style={styles.logoInner}>
            <Text style={styles.logoIcon}>✈</Text>
          </View>
        </View>
        <Text style={styles.brandName}>Sterling Aero</Text>
        <Text style={styles.brandTag}>SOLUTIONS LIMITED</Text>
      </View>

      <View style={styles.midBlock}>
        <Text style={styles.midLabel}>
          How are you using Sterling Aero today?
        </Text>
        <View style={styles.roleGrid}>

          <TouchableOpacity
            style={[styles.roleCard, role === 'passenger' && styles.roleCardSel]}
            onPress={() => setRole('passenger')}
            activeOpacity={0.8}
          >
            <View style={[styles.roleIcon, styles.passIcon]}>
              <Text style={styles.roleEmoji}>👤</Text>
            </View>
            <Text style={styles.roleTitle}>I'm a passenger</Text>
            <Text style={styles.roleSub}>Book flights, jets and transfers</Text>
            {role === 'passenger' && <View style={styles.dot} />}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.roleCard, role === 'driver' && styles.roleCardSel]}
            onPress={() => setRole('driver')}
            activeOpacity={0.8}
          >
            <View style={[styles.roleIcon, styles.drvIcon]}>
              <Text style={styles.roleEmoji}>🚗</Text>
            </View>
            <Text style={styles.roleTitle}>I'm a driver</Text>
            <Text style={styles.roleSub}>Accept trips and earn</Text>
            {role === 'driver' && <View style={styles.dot} />}
          </TouchableOpacity>

        </View>
      </View>

      <View style={styles.bottomBlock}>
        <TouchableOpacity
          style={styles.ctaBtn}
          onPress={handleContinue}
          activeOpacity={0.85}
        >
          <Text style={styles.ctaText}>
            {role === 'passenger' ? 'Continue as passenger' : 'Continue as driver'}
          </Text>
        </TouchableOpacity>

        <View style={styles.dividerRow}>
          <View style={styles.divLine} />
          <Text style={styles.divTxt}>or sign in with</Text>
          <View style={styles.divLine} />
        </View>

        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}>
            <Text style={styles.socialTxt}>G  Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <Text style={styles.socialTxt}> Apple</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.signinRow}>
          <Text style={styles.signinTxt}>Already have an account?  </Text>
          <TouchableOpacity onPress={() => router.push('/login')}>
            <Text style={styles.signinLink}>Sign in</Text>
          </TouchableOpacity>
        </View>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0C1929',
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    paddingBottom: 36,
    paddingTop: Platform.OS === 'ios' ? 0 : 24,
  },
  logoBlock: {
    alignItems: 'center',
    marginTop: 40,
  },
  logoRing: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  logoInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#185FA5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoIcon: {
    fontSize: 26,
    color: 'white',
  },
  brandName: {
    fontSize: 24,
    fontWeight: '500',
    color: 'white',
    letterSpacing: 0.5,
  },
  brandTag: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.4)',
    letterSpacing: 2,
    marginTop: 4,
  },
  midBlock: { width: '100%' },
  midLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.45)',
    textAlign: 'center',
    marginBottom: 16,
  },
  roleGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  roleCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  roleCardSel: {
    borderColor: 'rgba(55,138,221,0.7)',
    backgroundColor: 'rgba(55,138,221,0.12)',
  },
  roleIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  passIcon: { backgroundColor: 'rgba(55,138,221,0.2)' },
  drvIcon: { backgroundColor: 'rgba(99,153,34,0.2)' },
  roleEmoji: { fontSize: 22 },
  roleTitle: {
    fontSize: 13,
    fontWeight: '500',
    color: 'white',
    textAlign: 'center',
  },
  roleSub: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.4)',
    textAlign: 'center',
    lineHeight: 14,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#378ADD',
    marginTop: 2,
  },
  bottomBlock: { width: '100%' },
  ctaBtn: {
    backgroundColor: '#185FA5',
    borderRadius: 14,
    padding: 15,
    alignItems: 'center',
    marginBottom: 16,
  },
  ctaText: {
    fontSize: 15,
    fontWeight: '500',
    color: 'white',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  divLine: {
    flex: 1,
    height: 0.5,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  divTxt: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.3)',
  },
  socialRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  socialBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    padding: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  socialTxt: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
  },
  signinRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signinTxt: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.4)',
  },
  signinLink: {
    fontSize: 12,
    color: '#378ADD',
  },
});