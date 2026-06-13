import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="passenger-register" />
        <Stack.Screen name="otp-verify" />
        <Stack.Screen name="passenger-home" />
        <Stack.Screen name="flight-booking" />
        <Stack.Screen name="driver-register" />
        <Stack.Screen name="driver-pending" />
        <Stack.Screen name="driver-home" />
        <Stack.Screen name="live-tracking" />
        <Stack.Screen name="login" />
      </Stack>
      <StatusBar style="light" />
    </>
  );
}