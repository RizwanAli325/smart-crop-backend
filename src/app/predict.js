import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getBestCropRecommendation } from '../services/cropRecommendation';
import { getWeatherByCity } from '../services/weather';

const nutrientFields = [
  { key: 'N', label: 'Nitrogen (N)', placeholder: '90' },
  { key: 'P', label: 'Phosphorus (P)', placeholder: '42' },
  { key: 'K', label: 'Potassium (K)', placeholder: '43' },
];

export default function PredictScreen() {
  const [city, setCity] = useState('');
  const [nutrients, setNutrients] = useState({ N: '', P: '', K: '' });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  function updateNutrient(key, value) {
    setNutrients((current) => ({ ...current, [key]: value }));
    setResult(null);
  }

  async function recommendCrop() {
    if (!city.trim() || Object.values(nutrients).some((value) => !value.trim())) {
      Alert.alert('Missing Information', 'Enter a city name and all three nutrient values.');
      return;
    }

    const nutrientValues = {
      N: Number(nutrients.N),
      P: Number(nutrients.P),
      K: Number(nutrients.K),
    };
    if (Object.values(nutrientValues).some((value) => !Number.isFinite(value) || value < 0)) {
      Alert.alert('Invalid Values', 'Nitrogen, phosphorus, and potassium must be non-negative numbers.');
      return;
    }

    try {
      setLoading(true);
      setResult(null);

      const weather = await getWeatherByCity(city);
      setResult(getBestCropRecommendation({
        ...nutrientValues,
        temperature: weather.temperature,
        humidity: weather.humidity,
      }));
    } catch (error) {
      Alert.alert('Recommendation Error', error.message || 'Unable to get a crop recommendation.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.heading}>Crop Prediction</Text>

        <View style={styles.field}>
          <Text style={styles.label}>City Name</Text>
          <TextInput
            style={styles.input}
            value={city}
            editable={!loading}
            onChangeText={(value) => {
              setCity(value);
              setResult(null);
            }}
            placeholder="e.g. Bhakkar"
            autoCapitalize="words"
            returnKeyType="next"
          />
        </View>

        {nutrientFields.map(({ key, label, placeholder }) => (
          <View style={styles.field} key={key}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
              style={styles.input}
              value={nutrients[key]}
              editable={!loading}
              onChangeText={(value) => updateNutrient(key, value)}
              placeholder={`e.g. ${placeholder}`}
              keyboardType="decimal-pad"
            />
          </View>
        ))}

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={recommendCrop}
          disabled={loading}
          activeOpacity={0.8}
        >
          {loading
            ? <ActivityIndicator color="#FFFFFF" />
            : <Text style={styles.buttonText}>Get Crop Recommendation</Text>}
        </TouchableOpacity>

        {result && (
          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>Recommended Crop</Text>
            <Text style={styles.cropName}>{result.crop}</Text>
            <Text style={styles.resultDetail}>Confidence: {result.confidence}%</Text>
            <Text style={styles.resultDetail}>Sowing Season: {result.sowingSeason}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F6FBF7' },
  container: { padding: 18, paddingBottom: 40 },
  heading: { color: '#174D2D', fontSize: 24, fontWeight: '800', marginBottom: 18 },
  field: { marginBottom: 14 },
  label: { color: '#385343', fontWeight: '700', marginBottom: 6 },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CADCCA',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#176B3A',
    borderRadius: 12,
    minHeight: 54,
    padding: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#8BC49A',
  },
  resultLabel: { color: '#607267', fontWeight: '600' },
  cropName: { color: '#176B3A', fontSize: 32, fontWeight: '900', marginVertical: 8 },
  resultDetail: { color: '#385343', fontSize: 16, marginTop: 5 },
});
