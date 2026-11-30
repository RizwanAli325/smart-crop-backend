import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SoilScreen() {
  const [values, setValues] = useState({ ph: '', N: '', P: '', K: '' });
  const [result, setResult] = useState(null);

  function update(key, value) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function checkSoil() {
    const ph = Number(values.ph);
    const N = Number(values.N);
    const P = Number(values.P);
    const K = Number(values.K);
    const good = ph >= 5.5 && ph <= 7.5 && N >= 20 && P >= 20 && K >= 20;
    setResult(good ? 'Good' : 'Weak');
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Soil Health Check</Text>
        {[
          ['ph', 'Soil pH'],
          ['N', 'Nitrogen (N)'],
          ['P', 'Phosphorus (P)'],
          ['K', 'Potassium (K)'],
        ].map(([key, label]) => (
          <View style={styles.field} key={key}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
              style={styles.input}
              value={values[key]}
              onChangeText={(value) => update(key, value)}
              keyboardType="decimal-pad"
              placeholder="Enter value"
            />
          </View>
        ))}
        <TouchableOpacity style={styles.button} onPress={checkSoil}>
          <Text style={styles.buttonText}>CHECK SOIL</Text>
        </TouchableOpacity>
        {result && (
          <View style={[styles.result, result === 'Good' ? styles.good : styles.weak]}>
            <Text style={styles.resultTitle}>Soil is {result}</Text>
            <Text style={styles.resultText}>
              {result === 'Good'
                ? 'Your soil is suitable for most crops.'
                : 'Improve pH or nutrient levels before crop selection.'}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F6FBF7' },
  container: { padding: 18 },
  heading: { color: '#174D2D', fontSize: 24, fontWeight: '800', marginBottom: 12 },
  field: { marginBottom: 12 },
  label: { color: '#385343', fontWeight: '700', marginBottom: 5 },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#CADCCA', borderRadius: 10, padding: 14 },
  button: { backgroundColor: '#176B3A', borderRadius: 10, padding: 16, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: '800' },
  result: { marginTop: 18, borderRadius: 14, padding: 20, borderWidth: 1 },
  good: { backgroundColor: '#EAF6EE', borderColor: '#8BC49A' },
  weak: { backgroundColor: '#FFF1E8', borderColor: '#E8B08A' },
  resultTitle: { color: '#174D2D', fontSize: 22, fontWeight: '800' },
  resultText: { color: '#607267', marginTop: 6 },
});
