import React, { useContext, useState, useEffect } from 'react'; 
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { AppContext } from '../../context/AppContext';
import { Colors } from '../../constants/theme'; 
import { ENDPOINTS } from "../../src/config";

export default function Home() {
  const { isDarkMode, userId } = useContext(AppContext); 
  const [personality, setPersonality] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  
  const theme = isDarkMode ? Colors.dark : Colors.light;

  useEffect(() => {
    const fetchPersonality = async () => {
      try {
        const response = await fetch(`${ENDPOINTS.getPersonality}?user_id=${userId}`);
        const text = await response.text();
        console.log("API RESPONSE:", text);

        const data = JSON.parse(text);
        setPersonality(data);
      } catch (error) {
        console.error("Fetch Error:", error);
        setPersonality(null);
      } finally {
        setLoading(false);
      }
    };

    if (userId) fetchPersonality();
  }, [userId]);

  const categories = [
    { id: 'IQ', title: 'IQ', subtitle: 'Intelligence Quotient', icon: 'brain', colors: ['#002e57', '#00ffd5'] },
    { id: 'EQ', title: 'EQ', subtitle: 'Emotional Quotient', icon: 'heart-pulse', colors: ['#F43F5E', '#A855F7'] },
    { id: 'AQ', title: 'AQ', subtitle: 'Adversity Quotient', icon: 'puzzle', colors: ['#ff7300', '#f2e231'] },
    { id: 'SQ', title: 'SQ', subtitle: 'Spiritual Quotient', icon: 'account-group', colors: ['#67a700', '#90f7d7ea'] },
  ];

  return (
    <ScrollView 
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={[styles.statusCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.profileRow}>
          <LinearGradient colors={['#0D8FF2', '#F43F5E']} style={styles.avatarBorder}>
            <View style={[styles.avatarInner, { backgroundColor: theme.card }]}>
              <MaterialCommunityIcons name="robot-outline" size={35} color={theme.textMuted} />
            </View>
          </LinearGradient>
          
          <View style={{ flex: 1, marginLeft: 15 }}>
            <Text style={[styles.statusLabel, { color: theme.textMuted }]}>Your Archetype</Text>
            {loading ? (
              <ActivityIndicator size="small" color={theme.text} />
            ) : (
              <Text style={[styles.statusTitle, { color: theme.text }]}>
                {personality ? `${personality.mbti_code} - ${personality.personality}` : "Complete Test"}
              </Text>
            )}
          </View>
        </View>
      </View>

      <Text style={[styles.sectionTitle, { color: theme.text, marginBottom: 20 }]}>Simulation Categories</Text>
      
      <View style={styles.categoryList}>
        {Array.isArray(categories) && categories.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            style={styles.categoryCard} 
            onPress={() => router.push({
              pathname: "/quiz/index_quiz",
              params: {
                category: item.id,
                title: item.title,
              },
            })}
          >
            <LinearGradient colors={item.colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.categoryGradient}>
              <View style={styles.categoryContent}>
                <View style={styles.iconContainer}>
                  <MaterialCommunityIcons name={item.icon} size={28} color="#FFFFFF" />
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.categoryTitle}>{item.title}</Text>
                  <Text style={styles.categorySubtitle}>{item.subtitle}</Text>
                </View>
              </View>
              <View style={styles.playButton}>
                <MaterialCommunityIcons name="play" size={24} color="#FFFFFF" />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: { padding: 24, paddingTop: 130 },
  statusCard: { padding: 20, borderRadius: 24, marginBottom: 30, borderWidth: 1 },
  profileRow: { flexDirection: 'row', alignItems: 'center' },
  avatarBorder: { width: 64, height: 64, borderRadius: 32, padding: 3, justifyContent: 'center', alignItems: 'center' },
  avatarInner: { width: '100%', height: '100%', borderRadius: 29, justifyContent: 'center', alignItems: 'center' },
  statusLabel: { fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 },
  statusTitle: { fontSize: 16, fontWeight: '800' },
  sectionTitle: { fontSize: 20, fontWeight: '700' },
  categoryList: { gap: 15 },
  categoryCard: { width: '100%', height: 90, borderRadius: 24, overflow: 'hidden' },
  categoryGradient: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, justifyContent: 'space-between' },
  categoryContent: { flexDirection: 'row', alignItems: 'center' },
  iconContainer: { width: 50, height: 50, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  textContainer: { justifyContent: 'center' },
  categoryTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
  categorySubtitle: { color: '#FFFFFF', fontSize: 12, opacity: 0.8 },
  playButton: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' }
});