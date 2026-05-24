import { Redirect } from 'expo-router';
import { useContext, useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { AppContext } from '../context/AppContext';

export default function Index() {
  const { profileData } = useContext(AppContext);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setChecking(false), 300);
    return () => clearTimeout(timeout);
  }, []);

  if (checking) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0A0F14" }}>
        <ActivityIndicator size="large" color="#F43F5E" />
      </View>
    );
  }

  if (!profileData?.user?.name) {
    return <Redirect href="/(auth)/login" />;
  }

  return <Redirect href="/(tabs)" />;
}