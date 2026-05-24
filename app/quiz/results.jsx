import { useLocalSearchParams, useRouter } from 'expo-router';
import { useContext } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { CustomButton } from '../../components/Components';
import { Colors } from '../../constants/theme';
import { AppContext } from '../../context/AppContext';

export default function SimulationResults() {
  const { isDarkMode, profileData } = useContext(AppContext);
  const { category } = useLocalSearchParams();
  const currentTheme = isDarkMode ? Colors.dark : Colors.light;
  const router = useRouter();
  const currentPersona = profileData?.personality || "The Strategic Thinker";

  return (
    <ScrollView 
      contentContainerStyle={styles.container} 
      style={{ backgroundColor: currentTheme.background }}
    >
      <Text style={[styles.title, { color: currentTheme.text }]}>
        Simulation Complete
      </Text>
      
      <Text style={{ color: currentTheme.accentPink }}>
        Matrix Target: {category}
      </Text>
      
      <View style={[styles.statusBox, { backgroundColor: currentTheme.surface }]}>
        <Text style={{ color: currentTheme.textMuted }}>Current Archetype</Text>
        <Text style={{ color: currentTheme.accentBlue, fontWeight: 'bold' }}>
          {currentPersona}
        </Text>
      </View>
      
      <CustomButton 
        title="Finalize & Sync Dashboard" 
        onPress={() => router.replace('/(tabs)')} 
        colors={currentTheme.gradientBtn} 
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingTop: 50
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold'
  },
  statusBox: {
    padding: 20,
    borderRadius: 24,
    marginVertical: 20
  }
});