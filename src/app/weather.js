import { useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getWeatherByCity } from '../services/weather';

export default function WeatherScreen() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  async function fetchWeather() {
    try {
      setLoading(true);
      setWeather(await getWeatherByCity(city));
    } catch (error) {
      Alert.alert('Weather Error', error.message);
    } finally {
      setLoading(false);
    }
  }

  const cards = weather ? [
    ['🌡️', 'Temperature', `${weather.temperature} °C`],
    ['💧', 'Humidity', `${weather.humidity}%`],
    ['🌧️', 'Rainfall Chance', `${weather.rainfallChance}%`],
    ['💨', 'Wind Speed', `${weather.windSpeed} km/h`],
    ['🌤️', 'Weather Condition', weather.condition],
  ] : [];

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Live Weather</Text>
        <TextInput
          style={styles.input}
          value={city}
          onChangeText={setCity}
          placeholder="Enter City Name / شہر"
        />
        <TouchableOpacity style={styles.button} onPress={fetchWeather} disabled={loading}>
          {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.buttonText}>CHECK WEATHER</Text>}
        </TouchableOpacity>

        {cards.map(([icon, label, value]) => (
          <View style={styles.card} key={label}>
            <Text style={styles.icon}>{icon}</Text>
            <View>
              <Text style={styles.label}>{label}</Text>
              <Text style={styles.value}>{value}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F6FBF7' },
  container: { padding: 18 },
  heading: { color: '#174D2D', fontSize: 24, fontWeight: '800', marginBottom: 12 },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#CADCCA', borderRadius: 10, padding: 14 },
  button: { backgroundColor: '#176B3A', borderRadius: 10, padding: 15, alignItems: 'center', marginVertical: 12 },
  buttonText: { color: '#FFFFFF', fontWeight: '800' },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 14, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: '#DDEADF' },
  icon: { fontSize: 30, width: 48 },
  label: { color: '#617065', fontSize: 13 },
  value: { color: '#174D2D', fontSize: 20, fontWeight: '800', marginTop: 3 },
});
