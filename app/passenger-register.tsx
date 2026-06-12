import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    KeyboardAvoidingView, Platform,
    SafeAreaView, ScrollView,
    StyleSheet,
    Text, TextInput, TouchableOpacity,
    View
} from 'react-native';

export default function PassengerRegister() {
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    referral: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
    if (!form.fullName || !form.email || !form.phone || !form.password) {
      alert('Please fill in all required fields');
      return;
    }
    if (!agreed) {
      alert('Please agree to the Terms of Service');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push('/otp-verify');
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView showsVerticalScrollIndicator={false}>

          <View style={styles.progressRow}>
            <View style={[styles.progressDot, styles.progressActive]} />
            <View style={styles.progressDot} />
            <View style={styles.progressDot} />
          </View>

          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => router.back()}
            >
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>
            <View>
              <Text style={styles.headerTitle}>Create your account</Text>
              <Text style={styles.headerSub}>Step 1 of 3 — Personal details</Text>
            </View>
          </View>

          <View style={styles.form}>

            <View style={styles.field}>
              <Text style={styles.label}>Full name</Text>
              <View style={styles.inputWrap}>
                <Text style={styles.inputIcon}>👤</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your full name"
                  placeholderTextColor="#B4B2A9"
                  value={form.fullName}
                  onChangeText={v => setForm({ ...form, fullName: v })}
                  autoCapitalize="words"
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Email address</Text>
              <View style={styles.inputWrap}>
                <Text style={styles.inputIcon}>✉</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email"
                  placeholderTextColor="#B4B2A9"
                  value={form.email}
                  onChangeText={v => setForm({ ...form, email: v })}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Phone number</Text>
              <View style={styles.phoneRow}>
                <View style={styles.prefix}>
                  <Text style={styles.flag}>🇳🇬</Text>
                  <Text style={styles.prefixTxt}>+234</Text>
                </View>
                <TextInput
                  style={styles.phoneInput}
                  placeholder="0812 345 6789"
                  placeholderTextColor="#B4B2A9"
                  value={form.phone}
                  onChangeText={v => setForm({ ...form, phone: v })}
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputWrap}>
                <Text style={styles.inputIcon}>🔒</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Create a password"
                  placeholderTextColor="#B4B2A9"
                  value={form.password}
                  onChangeText={v => setForm({ ...form, password: v })}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Text style={styles.eyeIcon}>
                    {showPassword ? '👁' : '🙈'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>
                Referral code{'  '}
                <Text style={styles.optional}>(optional)</Text>
              </Text>
              <View style={styles.inputWrap}>
                <Text style={styles.inputIcon}>🎁</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter code if you have one"
                  placeholderTextColor="#B4B2A9"
                  value={form.referral}
                  onChangeText={v => setForm({ ...form, referral: v })}
                  autoCapitalize="characters"
                />
              </View>
            </View>

            <TouchableOpacity
              style={styles.termsRow}
              onPress={() => setAgreed(!agreed)}
              activeOpacity={0.7}
            >
              <View style={[styles.checkbox, agreed && styles.checkboxActive]}>
                {agreed && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.termsTxt}>
                I agree to Sterling Aero's{' '}
                <Text style={styles.link}>Terms of Service</Text>
                {' '}and{' '}
                <Text style={styles.link}>Privacy Policy</Text>
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.cta, loading && { opacity: 0.7 }]}
              onPress={handleRegister}
              activeOpacity={0.85}
              disabled={loading}
            >
              <Text style={styles.ctaTxt}>
                {loading ? 'Creating account...' : 'Create account'}
              </Text>
            </TouchableOpacity>

            <View style={styles.dividerRow}>
              <View style={styles.divLine} />
              <Text style={styles.divTxt}>or sign up with</Text>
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
              <Text style={styles.signinTxt}>Have an account? </Text>
              <TouchableOpacity onPress={() => router.push('/login')}>
                <Text style={styles.signinLink}>Sign in</Text>
              </TouchableOpacity>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0C1929',
  },
  progressRow: {
    flexDirection: 'row',
    gap: 4,
    justifyContent: 'center',
    paddingVertical: 10,
    backgroundColor: '#0C1929',
  },
  progressDot: {
    width: 20,
    height: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  progressActive: {
    width: 28,
    backgroundColor: '#185FA5',
  },
  header: {
    backgroundColor: '#0C1929',
    padding: 16,
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.7)',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '500',
    color: 'white',
  },
  headerSub: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.45)',
    marginTop: 2,
  },
  form: {
    backgroundColor: '#F8F7F4',
    padding: 20,
    paddingBottom: 40,
    gap: 14,
    flex: 1,
  },
  field: { gap: 5 },
  label: {
    fontSize: 12,
    fontWeight: '500',
    color: '#444441',
  },
  optional: {
    fontSize: 12,
    fontWeight: '400',
    color: '#888780',
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderWidth: 0.5,
    borderColor: '#D3D1C7',
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 11,
    gap: 8,
  },
  inputIcon: {
    fontSize: 16,
  },
  input: {
    flex: 1,
    fontSize: 13,
    color: '#2C2C2A',
  },
  eyeIcon: {
    fontSize: 16,
  },
  phoneRow: {
    flexDirection: 'row',
    gap: 8,
  },
  prefix: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'white',
    borderWidth: 0.5,
    borderColor: '#D3D1C7',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  flag: { fontSize: 16 },
  prefixTxt: {
    fontSize: 13,
    fontWeight: '500',
    color: '#2C2C2A',
  },
  phoneInput: {
    flex: 1,
    backgroundColor: 'white',
    borderWidth: 0.5,
    borderColor: '#D3D1C7',
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 11,
    fontSize: 13,
    color: '#2C2C2A',
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 0.5,
    borderColor: '#D3D1C7',
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
    flexShrink: 0,
  },
  checkboxActive: {
    backgroundColor: '#185FA5',
    borderColor: '#185FA5',
  },
  checkmark: {
    fontSize: 12,
    color: 'white',
    fontWeight: '500',
  },
  termsTxt: {
    flex: 1,
    fontSize: 12,
    color: '#5F5E5A',
    lineHeight: 18,
  },
  link: { color: '#185FA5' },
  cta: {
    backgroundColor: '#185FA5',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  ctaTxt: {
    fontSize: 15,
    fontWeight: '500',
    color: 'white',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  divLine: {
    flex: 1,
    height: 0.5,
    backgroundColor: '#D3D1C7',
  },
  divTxt: {
    fontSize: 11,
    color: '#888780',
  },
  socialRow: {
    flexDirection: 'row',
    gap: 8,
  },
  socialBtn: {
    flex: 1,
    backgroundColor: 'white',
    borderWidth: 0.5,
    borderColor: '#D3D1C7',
    borderRadius: 10,
    padding: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialTxt: {
    fontSize: 13,
    color: '#444441',
  },
  signinRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  signinTxt: {
    fontSize: 12,
    color: '#888780',
  },
  signinLink: {
    fontSize: 12,
    color: '#185FA5',
  },
});