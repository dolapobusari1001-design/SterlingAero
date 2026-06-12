import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Platform,
    SafeAreaView, ScrollView,
    StatusBar,
    StyleSheet,
    Text, TouchableOpacity,
    View
} from 'react-native';

export default function FlightBooking() {
  const router = useRouter();
  const [cabin, setCabin] = useState<'economy' | 'business'>('economy');
  const [selectedFlight, setSelectedFlight] = useState(0);
  const [tier, setTier] = useState<'regular' | 'premium' | 'vip'>('regular');

  const flights = {
    economy: [
      { route: 'LOS → ABV', time: '07:30 – 08:35', dur: '1h 05m', airline: 'Air Peace', price: 42000 },
      { route: 'LOS → ABV', time: '10:45 – 11:55', dur: '1h 10m', airline: 'Ibom Air', price: 38500 },
    ],
    business: [
      { route: 'LOS → ABV', time: '07:30 – 08:35', dur: '1h 05m', airline: 'Air Peace Biz', price: 185000 },
    ],
  };

  const tierPrices = { regular: 8000, premium: 18000, vip: 45000 };

  const currentFlights = flights[cabin];
  const flightPrice = currentFlights[selectedFlight]?.price || 0;
  const total = flightPrice + tierPrices[tier];

  // When switching cabin, reset tier to a valid one
  const handleCabinChange = (newCabin: 'economy' | 'business') => {
    setCabin(newCabin);
    setSelectedFlight(0);
    if (newCabin === 'economy') {
      setTier('regular');
    } else {
      setTier('vip');
    }
  };

  const isTierLocked = (t: 'regular' | 'premium' | 'vip') => {
    if (cabin === 'economy' && t === 'vip') return true;
    if (cabin === 'business' && t === 'regular') return true;
    return false;
  };

  const handleConfirm = () => {
    alert(
      `Booking confirmed!\n\nCabin: ${cabin === 'economy' ? 'Economy' : 'Business'}\nTransfer: ${tier.toUpperCase()}\nTotal: ₦${total.toLocaleString()}`
    );
    router.push('/passenger-home');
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
            <View>
              <Text style={styles.heroTitle}>Book your flight</Text>
              <Text style={styles.heroSub}>Lagos — Abuja · Wed 18 Jun</Text>
            </View>
          </View>
        </View>

        <View style={styles.body}>

          {/* Cabin class selector */}
          <Text style={styles.sectionLabel}>SELECT CABIN CLASS</Text>
          <View style={styles.cabinRow}>
            <TouchableOpacity
              style={[
                styles.cabinCard,
                styles.cabinEco,
                cabin === 'economy' && styles.cabinSelEco,
              ]}
              onPress={() => handleCabinChange('economy')}
              activeOpacity={0.85}
            >
              <Text style={styles.cabinIcon}>💺</Text>
              <Text style={styles.cabinName}>Economy</Text>
              <Text style={styles.cabinSub}>Standard seating</Text>
              <View style={[styles.cabinBadge, styles.cabinBadgeEco]}>
                <Text style={styles.cabinBadgeTxtEco}>From ₦38k</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.cabinCard,
                styles.cabinBiz,
                cabin === 'business' && styles.cabinSelBiz,
              ]}
              onPress={() => handleCabinChange('business')}
              activeOpacity={0.85}
            >
              <Text style={styles.cabinIcon}>👑</Text>
              <Text style={styles.cabinName}>Business</Text>
              <Text style={styles.cabinSub}>Premium cabin</Text>
              <View style={[styles.cabinBadge, styles.cabinBadgeBiz]}>
                <Text style={styles.cabinBadgeTxtBiz}>From ₦180k</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Available flights */}
          <Text style={styles.sectionLabel}>AVAILABLE FLIGHTS</Text>
          {currentFlights.map((flight, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.flightCard,
                selectedFlight === index && styles.flightCardSel,
              ]}
              onPress={() => setSelectedFlight(index)}
              activeOpacity={0.85}
            >
              <View style={styles.routeRow}>
                <View style={styles.airport}>
                  <Text style={styles.code}>LOS</Text>
                  <Text style={styles.city}>Lagos</Text>
                </View>
                <View style={styles.mid}>
                  <Text style={styles.dur}>{flight.dur}</Text>
                  <View style={styles.line} />
                  <Text style={styles.plane}>✈</Text>
                </View>
                <View style={styles.airport}>
                  <Text style={styles.code}>ABV</Text>
                  <Text style={styles.city}>Abuja</Text>
                </View>
              </View>
              <View style={styles.metaRow}>
                <Text style={styles.timeTxt}>{flight.time}</Text>
                <View style={[
                  styles.badge,
                  cabin === 'business' && styles.badgeBiz
                ]}>
                  <Text style={[
                    styles.badgeTxt,
                    cabin === 'business' && styles.badgeTxtBiz
                  ]}>{flight.airline}</Text>
                </View>
                <Text style={[
                  styles.priceTxt,
                  cabin === 'business' && styles.priceTxtBiz
                ]}>₦{flight.price.toLocaleString()}</Text>
              </View>
            </TouchableOpacity>
          ))}

          <View style={styles.divider} />

          {/* Ride tier selector */}
          <View style={styles.tierHeader}>
            <Text style={styles.tierHeaderIcon}>
              {cabin === 'economy' ? '🚗' : '👑'}
            </Text>
            <Text style={styles.tierHeaderTxt}>Add airport transfer</Text>
            <View style={[
              styles.lockBadge,
              cabin === 'economy' ? styles.lockBadgeEco : styles.lockBadgeBiz
            ]}>
              <Text style={[
                styles.lockBadgeTxt,
                cabin === 'economy' ? styles.lockBadgeTxtEco : styles.lockBadgeTxtBiz
              ]}>
                {cabin === 'economy' ? 'Economy options' : 'Business options'}
              </Text>
            </View>
          </View>

          <View style={styles.tierRow}>
            {(['regular', 'premium', 'vip'] as const).map((t) => {
              const locked = isTierLocked(t);
              const selected = tier === t;
              const labels = { regular: 'Regular', premium: 'Premium', vip: 'VIP' };
              const icons = { regular: '🚗', premium: '🚙', vip: '👑' };
              const subLabels = {
                regular: locked ? 'Biz only' : `₦${tierPrices.regular / 1000}k+`,
                premium: `₦${tierPrices.premium / 1000}k+`,
                vip: locked ? 'Biz only' : `₦${tierPrices.vip / 1000}k+`,
              };

              return (
                <TouchableOpacity
                  key={t}
                  style={[
                    styles.tierCard,
                    selected && !locked && styles.tierCardSel,
                    selected && !locked && t === 'vip' && styles.tierCardSelGold,
                    locked && styles.tierCardLocked,
                  ]}
                  onPress={() => !locked && setTier(t)}
                  activeOpacity={locked ? 1 : 0.85}
                  disabled={locked}
                >
                  <Text style={styles.tierIcon}>{icons[t]}</Text>
                  <Text style={styles.tierName}>{labels[t]}</Text>
                  <Text style={styles.tierSub}>{subLabels[t]}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Total */}
          <View style={[
            styles.totalRow,
            cabin === 'business' && styles.totalRowBiz
          ]}>
            <Text style={styles.totalLabel}>
              {cabin === 'economy' ? 'Economy' : 'Business'} + {tier === 'regular' ? 'Regular' : tier === 'premium' ? 'Premium' : 'VIP'} transfer
            </Text>
            <Text style={[
              styles.totalVal,
              cabin === 'business' && styles.totalValBiz
            ]}>₦{total.toLocaleString()}</Text>
          </View>

          <TouchableOpacity
            style={[
              styles.cta,
              cabin === 'business' && styles.ctaBiz
            ]}
            onPress={handleConfirm}
            activeOpacity={0.85}
          >
            <Text style={styles.ctaTxt}>
              {cabin === 'economy' ? 'Confirm booking' : 'Confirm business booking'}
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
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
  body: {
    padding: 16,
  },
  sectionLabel: {
    fontSize: 11,
    color: '#888780',
    letterSpacing: 0.5,
    marginBottom: 10,
    marginTop: 4,
  },
  cabinRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  cabinCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
  },
  cabinEco: {
    borderColor: '#D3D1C7',
    borderTopWidth: 3,
    borderTopColor: '#378ADD',
  },
  cabinBiz: {
    borderColor: '#D3D1C7',
    borderTopWidth: 3,
    borderTopColor: '#BA7517',
  },
  cabinSelEco: {
    borderColor: '#185FA5',
    borderWidth: 2,
    borderTopColor: '#185FA5',
    borderTopWidth: 3,
  },
  cabinSelBiz: {
    borderColor: '#BA7517',
    borderWidth: 2,
    borderTopColor: '#BA7517',
    borderTopWidth: 3,
  },
  cabinIcon: {
    fontSize: 22,
    marginBottom: 6,
  },
  cabinName: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  cabinSub: {
    fontSize: 10,
    color: '#888780',
    marginTop: 2,
    marginBottom: 6,
  },
  cabinBadge: {
    borderRadius: 20,
    paddingVertical: 3,
    paddingHorizontal: 10,
  },
  cabinBadgeEco: {
    backgroundColor: '#E6F1FB',
  },
  cabinBadgeBiz: {
    backgroundColor: '#FAEEDA',
  },
  cabinBadgeTxtEco: {
    fontSize: 10,
    color: '#0C447C',
    fontWeight: '500',
  },
  cabinBadgeTxtBiz: {
    fontSize: 10,
    color: '#633806',
    fontWeight: '500',
  },
  flightCard: {
    backgroundColor: 'white',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D3D1C7',
    padding: 14,
    marginBottom: 10,
  },
  flightCardSel: {
    borderColor: '#185FA5',
    borderWidth: 2,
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
    fontSize: 20,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  city: {
    fontSize: 10,
    color: '#888780',
  },
  mid: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 10,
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
    fontSize: 13,
    color: '#185FA5',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeTxt: {
    fontSize: 11,
    color: '#5F5E5A',
  },
  badge: {
    backgroundColor: '#E6F1FB',
    borderRadius: 20,
    paddingVertical: 3,
    paddingHorizontal: 8,
  },
  badgeBiz: {
    backgroundColor: '#FAEEDA',
  },
  badgeTxt: {
    fontSize: 9,
    color: '#0C447C',
    fontWeight: '500',
  },
  badgeTxtBiz: {
    color: '#633806',
  },
  priceTxt: {
    fontSize: 14,
    fontWeight: '500',
    color: '#185FA5',
  },
  priceTxtBiz: {
    color: '#BA7517',
  },
  divider: {
    height: 0.5,
    backgroundColor: '#D3D1C7',
    marginVertical: 14,
  },
  tierHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  tierHeaderIcon: {
    fontSize: 16,
  },
  tierHeaderTxt: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1A1A1A',
    flex: 1,
  },
  lockBadge: {
    borderRadius: 20,
    paddingVertical: 3,
    paddingHorizontal: 10,
  },
  lockBadgeEco: {
    backgroundColor: '#E6F1FB',
  },
  lockBadgeBiz: {
    backgroundColor: '#FAEEDA',
  },
  lockBadgeTxt: {
    fontSize: 10,
    fontWeight: '500',
  },
  lockBadgeTxtEco: {
    color: '#0C447C',
  },
  lockBadgeTxtBiz: {
    color: '#633806',
  },
  tierRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  tierCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D3D1C7',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: 'white',
  },
  tierCardSel: {
    borderColor: '#185FA5',
    borderWidth: 2,
    backgroundColor: '#E6F1FB',
  },
  tierCardSelGold: {
    borderColor: '#BA7517',
    backgroundColor: '#FAEEDA',
  },
  tierCardLocked: {
    opacity: 0.35,
  },
  tierIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  tierName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  tierSub: {
    fontSize: 10,
    color: '#888780',
    marginTop: 2,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#E6F1FB',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  totalRowBiz: {
    backgroundColor: '#FAEEDA',
  },
  totalLabel: {
    fontSize: 12,
    color: '#5F5E5A',
    flex: 1,
  },
  totalVal: {
    fontSize: 18,
    fontWeight: '500',
    color: '#185FA5',
  },
  totalValBiz: {
    color: '#BA7517',
  },
  cta: {
    backgroundColor: '#185FA5',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    marginBottom: 30,
  },
  ctaBiz: {
    backgroundColor: '#854F0B',
  },
  ctaTxt: {
    fontSize: 15,
    fontWeight: '500',
    color: 'white',
  },
});