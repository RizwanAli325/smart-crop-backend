import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

const gradient = ['#176B3A', '#159D91'];

const cards = [
  {
    title: 'Crop Prediction',
    subtitle: 'فصل کی سفارش',
    icon: '🌾',
    route: '/predict',
    colors: ['#E9F8EC', '#C9F0D3'],
    iconBackground: '#D5F0DC',
  },
  {
    title: 'Soil Check',
    subtitle: 'زمین کی جانچ',
    icon: '🪴',
    route: '/soil',
    colors: ['#E3F8F9', '#C9EEEB'],
    iconBackground: '#C8EEEB',
  },
  {
    title: 'Weather',
    subtitle: 'موسم کی معلومات',
    icon: '🌤️',
    route: '/weather',
    colors: ['#FFF3CF', '#DCEEFF'],
    iconBackground: '#F8E9BB',
  },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.container}>
        <LinearGradient
          colors={gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.topBar}
        >
          <View style={styles.brandLockup}>
            <View style={styles.logoMark}>
              <Text style={styles.logoIcon}>🌱</Text>
            </View>
            <View style={styles.brandText}>
              <Text style={styles.brand}>Smart Crop</Text>
              <Text style={styles.subtitle} numberOfLines={1} adjustsFontSizeToFit>
                Farming Decision System
              </Text>
            </View>
          </View>
          <View style={styles.settingsCircle} accessibilityLabel="Settings">
            <Text style={styles.settingsIcon}>⚙</Text>
          </View>
        </LinearGradient>

        <LinearGradient
          colors={gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.banner}
        >
          <Text style={styles.bannerTitle}>Hello, Farmer!</Text>
          <Text style={styles.bannerSubtitle}>How can we help your farm today?</Text>
        </LinearGradient>

        <View style={styles.cardList}>
          {cards.map((card) => (
            <TouchableOpacity
              key={card.title}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel={card.title}
              onPress={() => router.push(card.route)}
            >
              <LinearGradient
                colors={card.colors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.card}
              >
                <View style={[styles.iconWrap, { backgroundColor: card.iconBackground }]}>
                  <Text style={styles.icon}>{card.icon}</Text>
                </View>
                <View style={styles.cardText}>
                  <Text style={styles.cardTitle} numberOfLines={1} adjustsFontSizeToFit>
                    {card.title}
                  </Text>
                  <Text style={styles.cardSubtitle} numberOfLines={1}>
                    {card.subtitle}
                  </Text>
                </View>
                <Text style={styles.cardArrow}>›</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.historyButton}
          onPress={() => router.push('/history')}
          activeOpacity={0.8}
        >
          <Text style={styles.historyText} numberOfLines={1}>
            Previous Recommendations
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F5FAF7' },
  container: { paddingHorizontal: 18, paddingTop: 10, paddingBottom: 32 },
  topBar: {
    minHeight: 78,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandLockup: { flexDirection: 'row', alignItems: 'center', flex: 1, minWidth: 0 },
  logoMark: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  logoIcon: { fontSize: 28 },
  brandText: { flex: 1, minWidth: 0 },
  brand: { color: '#FFFFFF', fontSize: 20, fontWeight: '800' },
  subtitle: { color: '#DDF5EE', fontSize: 12, marginTop: 2 },
  settingsCircle: {
    width: 48,
    height: 48,
    flexShrink: 0,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  settingsIcon: { color: '#176B3A', fontSize: 24, lineHeight: 28, fontWeight: '700' },
  banner: { borderRadius: 22, padding: 22, marginBottom: 18 },
  bannerTitle: { color: '#FFFFFF', fontSize: 25, fontWeight: '800' },
  bannerSubtitle: { color: '#E4F6F1', fontSize: 15, marginTop: 7 },
  cardList: { gap: 14 },
  card: {
    minHeight: 124,
    borderRadius: 21,
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrap: {
    width: 70,
    height: 70,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  icon: { fontSize: 36 },
  cardText: { flex: 1, minWidth: 0 },
  cardTitle: { color: '#174D2D', fontSize: 18, fontWeight: '800' },
  cardSubtitle: { color: '#4E6B58', fontSize: 13, marginTop: 6 },
  cardArrow: { color: '#37644A', fontSize: 30, marginLeft: 8, lineHeight: 32 },
  historyButton: {
    minHeight: 54,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingHorizontal: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#BFD8C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyText: { color: '#176B3A', textAlign: 'center', fontWeight: '700', fontSize: 15 },
});
