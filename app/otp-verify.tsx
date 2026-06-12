import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    SafeAreaView,
    StyleSheet,
    Text, TextInput, TouchableOpacity,
    View
} from 'react-native';

export default function OTPVerify() {
  const router = useRouter();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resent, setResent] = useState(false);
  const inputs = useRef<(TextInput | null)[]>([]);

  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    if (text && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const code = otp.join('');
    if (code.length < 6) {
      alert('Please enter the 6-digit code');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push('/passenger-home');
    }, 1500);
  };

  const handleResend = () => {
    setResent(true);
    setTimeout(() => setResent(false), 3000);
  };

  const filled = otp.filter(d => d !== '').length;

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.progressRow}>
        <View style={styles.progressDot} />
        <View style={[styles.progressDot, styles.progressActive]} />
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
          <Text style={styles.headerTitle}>Verify your number</Text>
          <Text style={styles.headerSub}>Step 2 of 3 — Phone confirmation</Text>
        </View>
      </View>

      <View style={styles.body}>

        <View style={styles.iconWrap}>
          <Text style={styles.iconEmoji}>📱</Text>
        </View>

        <Text style={styles.title}>Enter the code we sent</Text>
        <Text style={styles.subtitle}>
          A 6-digit code was sent to your Nigerian phone number via SMS
        </Text>

        <View style={styles.otpRow}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => { inputs.current[index] = ref; }}
              style={[
                styles.otpBox,
                digit ? styles.otpBoxFilled : null,
              ]}
              value={digit}
              onChangeText={text => handleChange(text.slice(-1), index)}
              onKeyPress={e => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              textAlign="center"
              selectionColor="#185FA5"
            />
          ))}
        </View>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${(filled / 6) * 100}%` }
            ]}
          />
        </View>
        <Text style={styles.progressTxt}>{filled} of 6 digits entered</Text>

        <TouchableOpacity
          style={[styles.cta, loading && { opacity: 0.7 }]}
          onPress={handleVerify}
          activeOpacity={0.85}
          disabled={loading}
        >
          <Text style={styles.ctaTxt}>
            {loading ? 'Verifying...' : 'Verify my number'}
          </Text>
        </TouchableOpacity>

        <View style={styles.resendRow}>
          <Text style={styles.resendTxt}>Didn't receive a code? </Text>
          <TouchableOpacity onPress={handleResend}>
            <Text style={styles.resendLink}>
              {resent ? 'Code resent ✓' : 'Resend code'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoIcon}>🔒</Text>
          <Text style={styles.infoTxt}>
            Your number is only used to verify your identity and keep your account secure. We never share it with drivers.
          </Text>
        </View>

      </View>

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
  body: {
    flex: 1,
    backgroundColor: '#F8F7F4',
    padding: 24,
    alignItems: 'center',
  },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#E6F1FB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  iconEmoji: {
    fontSize: 32,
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
    marginBottom: 32,
    paddingHorizontal: 16,
  },
  otpRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  otpBox: {
    width: 44,
    height: 54,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#D3D1C7',
    backgroundColor: 'white',
    fontSize: 22,
    fontWeight: '500',
    color: '#1A1A1A',
    textAlign: 'center',
  },
  otpBoxFilled: {
    borderColor: '#185FA5',
    backgroundColor: '#E6F1FB',
  },
  progressBar: {
    width: '100%',
    height: 3,
    backgroundColor: '#D3D1C7',
    borderRadius: 2,
    marginBottom: 6,
    overflow: 'hidden',
  },
  progressFill: {
    height: 3,
    backgroundColor: '#185FA5',
    borderRadius: 2,
  },
  progressTxt: {
    fontSize: 11,
    color: '#888780',
    marginBottom: 24,
  },
  cta: {
    backgroundColor: '#185FA5',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    width: '100%',
    marginBottom: 16,
  },
  ctaTxt: {
    fontSize: 15,
    fontWeight: '500',
    color: 'white',
  },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  resendTxt: {
    fontSize: 13,
    color: '#888780',
  },
  resendLink: {
    fontSize: 13,
    color: '#185FA5',
    fontWeight: '500',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#E6F1FB',
    borderRadius: 10,
    padding: 12,
    width: '100%',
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
});