import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    KeyboardAvoidingView, Platform,
    SafeAreaView, ScrollView,
    StyleSheet,
    Text, TextInput, TouchableOpacity,
    View
} from 'react-native';

export default function DriverRegister() {
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    plate: '',
    makeModel: '',
    year: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [vehicleType, setVehicleType] = useState<'regular' | 'premium' | 'vip'>('regular');
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [docs, setDocs] = useState({
    license: false,
    registration: false,
    insurance: false,
    photo: false,
  });

  const toggleDoc = (key: keyof typeof docs) => {
    setDocs({ ...docs, [key]: !docs[key] });
  };

  const handleRegister = () => {
    if (!form.fullName || !form.email || !form.phone || !form.password) {
      alert('Please fill in all required fields');
      return;
    }
    if (!form.plate || !form.makeModel) {
      alert('Please enter your vehicle details');
      return;
    }
    if (!agreed) {
      alert('Please agree to the Terms of Service');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push('/driver-pending');
    }, 1500);
  };

  const vehicleOptions = [
    { key: 'regular', label: 'Regular', sub: 'Sedan', icon: '🚗', color: '#378ADD' },
    { key: 'premium', label: 'Premium', sub: 'SUV', icon: '🚙', color: '#185FA5' },
    { key: 'vip', label: 'VIP', sub: 'Luxury', icon: '👑', color: '#BA7517' },
  ] as const;

  const docItems = [
    { key: 'license', label: "Driver's licence", icon: '🪪' },
    { key: 'registration', label: 'Vehicle registration', icon: '📄' },
    { key: 'insurance', label: 'Insurance certificate', icon: '🛡️' },
    { key: 'photo', label: 'Profile photo', icon: '📷' },
  ] as const;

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
            <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>
            <View>
              <Text style={styles.headerTitle}>Driver registration</Text>
              <Text style={styles.headerSub}>Step 1 of 2 — Your details &amp; vehicle</Text>
            </View>
          </View>

          <View style={styles.form}>

            {/* Personal details */}
            <Text style={styles.sectionLabel}>PERSONAL DETAILS</Text>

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
                  <Text style={styles.eyeIcon}>{showPassword ? '👁' : '🙈'}</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Vehicle type */}
            <Text style={styles.sectionLabel}>VEHICLE TYPE</Text>
            <View style={styles.vehicleRow}>
              {vehicleOptions.map(opt => (
                <TouchableOpacity
                  key={opt.key}
                  style={[
                    styles.vehicleCard,
                    vehicleType === opt.key && {
                      borderColor: opt.color,
                      borderWidth: 2,
                      backgroundColor: opt.key === 'vip' ? '#FAEEDA' : '#E6F1FB',
                    },
                  ]}
                  onPress={() => setVehicleType(opt.key)}
                  activeOpacity={0.85}
                >
                  <Text style={styles.vehicleIcon}>{opt.icon}</Text>
                  <Text style={styles.vehicleName}>{opt.label}</Text>
                  <Text style={styles.vehicleSub}>{opt.sub}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Vehicle details */}
            <Text style={styles.sectionLabel}>VEHICLE DETAILS</Text>

            <View style={styles.field}>
              <Text style={styles.label}>Make &amp; model</Text>
              <View style={styles.inputWrap}>
                <Text style={styles.inputIcon}>🚘</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Toyota Camry"
                  placeholderTextColor="#B4B2A9"
                  value={form.makeModel}
                  onChangeText={v => setForm({ ...form, makeModel: v })}
                />
              </View>
            </View>

            <View style={styles.rowFields}>
              <View style={[styles.field, { flex: 1 }]}>
                <Text style={styles.label}>Plate number</Text>
                <View style={styles.inputWrap}>
                  <Text style={styles.inputIcon}>🔢</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="KJA-821-AA"
                    placeholderTextColor="#B4B2A9"
                    value={form.plate}
                    onChangeText={v => setForm({ ...form, plate: v.toUpperCase() })}
                    autoCapitalize="characters"
                  />
                </View>
              </View>
              <View style={[styles.field, { flex: 1 }]}>
                <Text style={styles.label}>Year</Text>
                <View style={styles.inputWrap}>
                  <Text style={styles.inputIcon}>📅</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="2020"
                    placeholderTextColor="#B4B2A9"
                    value={form.year}
                    onChangeText={v => setForm({ ...form, year: v })}
                    keyboardType="number-pad"
                    maxLength={4}
                  />
                </View>
              </View>
            </View>

            {/* Documents */}
            <Text style={styles.sectionLabel}>UPLOAD DOCUMENTS</Text>
            <Text style={styles.docHint}>
              Tap each item to simulate uploading. Your developer will connect this to camera/file picker and Youverify.
            </Text>

            {docItems.map(doc => (
              <TouchableOpacity
                key={doc.key}
                style={styles.docRow}
                onPress={() => toggleDoc(doc.key)}
                activeOpacity={0.7}
              >
                <Text style={styles.docIcon}>{doc.icon}</Text>
                <Text style={styles.docLabel}>{doc.label}</Text>
                <View style={[
                  styles.docStatus,
                  docs[doc.key] ? styles.docStatusDone : styles.docStatusPending
                ]}>
                  <Text style={[
                    styles.docStatusTxt,
                    docs[doc.key] ? styles.docStatusTxtDone : styles.docStatusTxtPending
                  ]}>
                    {docs[doc.key] ? '✓ Uploaded' : 'Upload'}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}

            {/* Terms */}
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
                <Text style={styles.link}>Driver Terms</Text>
                {' '}and confirm all information provided is accurate
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.cta, loading && { opacity: 0.7 }]}
              onPress={handleRegister}
              activeOpacity={0.85}
              disabled={loading}
            >
              <Text style={styles.ctaTxt}>
                {loading ? 'Submitting application...' : 'Submit application'}
              </Text>
            </TouchableOpacity>

            <View style={styles.signinRow}>
              <Text style={styles.signinTxt}>Already a driver? </Text>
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
  container: { flex: 1, backgroundColor: '#0C1929' },
  progressRow: {
    flexDirection: 'row', gap: 4,
    justifyContent: 'center', paddingVertical: 10,
  },
  progressDot: {
    width: 20, height: 3, borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  progressActive: { width: 28, backgroundColor: '#639922' },
  header: {
    padding: 16, paddingBottom: 20,
    flexDirection: 'row', alignItems: 'center', gap: 12,
  },
  backBtn: {
    width: 34, height: 34, borderRadius: 17,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center',
  },
  backArrow: { fontSize: 18, color: 'rgba(255,255,255,0.7)' },
  headerTitle: { fontSize: 17, fontWeight: '500', color: 'white' },
  headerSub: { fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 2 },
  form: {
    backgroundColor: '#F8F7F4',
    padding: 20, paddingBottom: 40,
    gap: 12,
  },
  sectionLabel: {
    fontSize: 11, color: '#888780', letterSpacing: 0.5,
    marginTop: 8, marginBottom: 2,
  },
  field: { gap: 5 },
  label: { fontSize: 12, fontWeight: '500', color: '#444441' },
  inputWrap: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'white', borderWidth: 0.5,
    borderColor: '#D3D1C7', borderRadius: 10,
    paddingHorizontal: 13, paddingVertical: 11, gap: 8,
  },
  inputIcon: { fontSize: 16 },
  input: { flex: 1, fontSize: 13, color: '#2C2C2A' },
  eyeIcon: { fontSize: 16 },
  phoneRow: { flexDirection: 'row', gap: 8 },
  prefix: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: 'white', borderWidth: 0.5,
    borderColor: '#D3D1C7', borderRadius: 10,
    paddingHorizontal: 12, paddingVertical: 11,
  },
  flag: { fontSize: 16 },
  prefixTxt: { fontSize: 13, fontWeight: '500', color: '#2C2C2A' },
  phoneInput: {
    flex: 1, backgroundColor: 'white',
    borderWidth: 0.5, borderColor: '#D3D1C7',
    borderRadius: 10, paddingHorizontal: 13,
    paddingVertical: 11, fontSize: 13, color: '#2C2C2A',
  },
  vehicleRow: { flexDirection: 'row', gap: 8 },
  vehicleCard: {
    flex: 1, borderWidth: 1, borderColor: '#D3D1C7',
    borderRadius: 12, paddingVertical: 14, alignItems: 'center',
    backgroundColor: 'white',
  },
  vehicleIcon: { fontSize: 22, marginBottom: 4 },
  vehicleName: { fontSize: 12, fontWeight: '500', color: '#1A1A1A' },
  vehicleSub: { fontSize: 10, color: '#888780', marginTop: 2 },
  rowFields: { flexDirection: 'row', gap: 10 },
  docHint: {
    fontSize: 11, color: '#888780', lineHeight: 16,
    marginBottom: 6, marginTop: -2,
  },
  docRow: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: 'white', borderWidth: 0.5,
    borderColor: '#D3D1C7', borderRadius: 10,
    paddingHorizontal: 13, paddingVertical: 12,
  },
  docIcon: { fontSize: 18 },
  docLabel: { flex: 1, fontSize: 13, color: '#1A1A1A' },
  docStatus: {
    borderRadius: 20, paddingVertical: 4, paddingHorizontal: 12,
  },
  docStatusPending: { backgroundColor: '#E6F1FB' },
  docStatusDone: { backgroundColor: '#EAF3DE' },
  docStatusTxt: { fontSize: 11, fontWeight: '500' },
  docStatusTxtPending: { color: '#0C447C' },
  docStatusTxtDone: { color: '#27500A' },
  termsRow: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 10,
    marginTop: 8,
  },
  checkbox: {
    width: 20, height: 20, borderRadius: 5,
    borderWidth: 0.5, borderColor: '#D3D1C7',
    backgroundColor: 'white', alignItems: 'center',
    justifyContent: 'center', marginTop: 1, flexShrink: 0,
  },
  checkboxActive: { backgroundColor: '#639922', borderColor: '#639922' },
  checkmark: { fontSize: 12, color: 'white', fontWeight: '500' },
  termsTxt: { flex: 1, fontSize: 12, color: '#5F5E5A', lineHeight: 18 },
  link: { color: '#185FA5' },
  cta: {
    backgroundColor: '#639922', borderRadius: 12,
    padding: 14, alignItems: 'center', marginTop: 4,
  },
  ctaTxt: { fontSize: 15, fontWeight: '500', color: 'white' },
  signinRow: {
    flexDirection: 'row', justifyContent: 'center',
    alignItems: 'center', marginTop: 4,
  },
  signinTxt: { fontSize: 12, color: '#888780' },
  signinLink: { fontSize: 12, color: '#185FA5' },
});