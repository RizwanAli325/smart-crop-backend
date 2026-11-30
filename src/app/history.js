import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

const BACKEND_URL = 'http://192.168.1.24:5000';

function formatDate(value) {
  if (!value) return 'Unknown';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Unknown';
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function HistoryScreen() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadHistory() {
    try {
      setLoading(true);
      const response = await fetch(`${BACKEND_URL}/history`);
      const data = await response.json();
      setHistory(Array.isArray(data) ? data : []);
    } catch (error) {
      setHistory([]);
    } finally {
      setLoading(false);
    }
  }

  useFocusEffect(useCallback(() => {
    loadHistory();
  }, []));

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#176B3A" />
        </View>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item, index) => item._id || item.id || String(index)}
          contentContainerStyle={styles.container}
          refreshControl={<RefreshControl refreshing={loading} onRefresh={loadHistory} />}
          ListEmptyComponent={<Text style={styles.empty}>No recommendations yet.</Text>}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View>
                <Text style={styles.crop}>{String(item.crop || 'Unknown')}</Text>
                <Text style={styles.date}>{formatDate(item.date)}</Text>
              </View>
              <View style={styles.confidenceBadge}>
                <Text style={styles.confidence}>{item.confidence}%</Text>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F6FBF7' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  container: { padding: 16 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 16, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#DDEADF' },
  crop: { color: '#174D2D', fontSize: 20, fontWeight: '800' },
  date: { color: '#718076', marginTop: 5 },
  confidenceBadge: { backgroundColor: '#E4F3E7', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7 },
  confidence: { color: '#176B3A', fontWeight: '800' },
  empty: { textAlign: 'center', color: '#718076', marginTop: 40 },
});
