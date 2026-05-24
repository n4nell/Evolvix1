import { Tabs } from 'expo-router';
import React, { useContext } from 'react';
import { View, Image, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons'; 
import { AppContext } from '../../context/AppContext';
import { Colors } from '../../constants/theme';

export default function TabLayout() {
  const { isDarkMode } = useContext(AppContext);
  const currentTheme = isDarkMode ? Colors.dark : Colors.light;

  const CustomHeader = () => (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 10 }}>
      <View style={{ width: 55, height: 55, position: 'relative' }}>
        <Image 
          source={require('../../assets/images/bg_logo.png')} 
          style={{ width: 55, height: 55, position: 'absolute', resizeMode: 'contain' }} 
        />
        <Image 
          source={require('../../assets/images/evolvix.png')} 
          style={{ 
            width: 45, 
            height: 45, 
            position: 'absolute', 
            top: 5, 
            left: 5, 
            resizeMode: 'contain' 
          }} 
        />
      </View>
      
      <Text style={{ 
        color: currentTheme.text, 
        fontSize: 18, 
        fontWeight: '800', 
        marginLeft: 5 
      }}>Evolvix</Text>
    </View>
  );

  return (
    <Tabs
      screenOptions={{
        headerLeft: () => <CustomHeader />,
        headerLeftContainerStyle: { paddingLeft: 10, minWidth: 160 },
        headerTitle: "",
        headerTransparent: true, 
        headerStyle: { 
          backgroundColor: isDarkMode ? 'rgba(0, 0, 0, 0.4)' : 'rgba(255, 255, 255, 0.8)',
        },
        headerShadowVisible: false,
        tabBarActiveTintColor: currentTheme.accentBlue || '#0D8FF2',
        tabBarInactiveTintColor: '#64748B',
        tabBarLabelPosition: 'below-icon',
        tabBarStyle: {
          backgroundColor: currentTheme.background,
          borderTopColor: currentTheme.border || '#1E293B',
          height: 75, 
          paddingBottom: 10,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginBottom: 2, 
        },
      }}>
      <Tabs.Screen name="index" options={{ title: 'HOME', tabBarIcon: ({ color }) => <MaterialCommunityIcons size={26} name="home-outline" color={color} /> }} />
      <Tabs.Screen name="history" options={{ title: 'HISTORY', tabBarIcon: ({ color }) => <MaterialCommunityIcons size={26} name="history" color={color} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'PROFILE', tabBarIcon: ({ color }) => <MaterialCommunityIcons size={26} name="account-outline" color={color} /> }} />
    </Tabs>
  );
}