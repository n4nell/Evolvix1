import { Stack } from 'expo-router';
import { AppProvider } from '../context/AppContext';
import { useContext, useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { AppContext } from '../context/AppContext';

function AuthGate({ children }) {
  const { profileData } = useContext(AppContext);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 400);
    return () => clearTimeout(t);
  }, []);

  if (!ready) {
    return (
      <View style={{ flex: 1, backgroundColor: "#0A0F14", justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#F43F5E" />
      </View>
    );
  }

  return children;
}

export default function RootLayout() {
  return (
    <AppProvider>
      <AuthGate>
        <Stack screenOptions={{ headerShown: false }} />
      </AuthGate>
    </AppProvider>
  );
}