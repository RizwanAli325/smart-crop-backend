import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

// Stack navigation keeps all proposal screens in one simple mobile flow.
export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#176B3A' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '700' },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Smart Crop' }} />
        <Stack.Screen name="predict" options={{ title: 'Crop Prediction' }} />
        <Stack.Screen name="soil" options={{ title: 'Soil Check' }} />
        <Stack.Screen name="weather" options={{ title: 'Weather' }} />
        <Stack.Screen name="history" options={{ title: 'Prediction History' }} />
      </Stack>
    </>
  );
}
