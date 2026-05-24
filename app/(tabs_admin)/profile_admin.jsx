import React, { useContext } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, Alert } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons"; 
import { AppContext } from "../../context/AppContext";
import { Colors } from "../../constants/theme";
import { useRouter } from "expo-router"; 

export default function ProfileScreenAdmin() {
  const { profileData, setUserRole, isDarkMode, setIsDarkMode } = useContext(AppContext);
  const router = useRouter(); 
  const theme = isDarkMode ? Colors.dark : Colors.light;

  const userData = { name: "Admin", email: "admin@email.com" };

  const handleLogout = () => {
    Alert.alert(
      "Confirm Logout",
      "Are you sure you want to log out of Evolvix?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: () => {
            setUserRole(null); 
            router.replace("/(auth)/login");
            }
          }
        ]
    );
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      contentInsetAdjustmentBehavior="automatic"
    >
      <View style={[styles.profileCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={[styles.avatarOuter, { borderColor: theme.accentBlue }]}>
          <MaterialCommunityIcons name="account" size={48} color={theme.textMuted} />
        </View>

        <View>
          <Text style={[styles.name, { color: theme.text }]}>{userData.name}</Text>
          <Text style={[styles.email, { color: theme.textMuted }]}>{userData.email}</Text>
        </View>

        <TouchableOpacity 
          onPress={() => setIsDarkMode(!isDarkMode)}
          style={[styles.themeToggle, { backgroundColor: theme.border }]}
        >
          <MaterialCommunityIcons 
            name={isDarkMode ? "weather-night" : "weather-sunny"} 
            size={22} 
            color={isDarkMode ? theme.accentBlue : theme.accentPink} 
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[styles.logoutBtn, { borderColor: theme.accentPink }]}
        onPress={handleLogout}
      >
        <Text style={[styles.logoutText, { color: theme.accentPink }]}>LOGOUT</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 24, paddingTop: 120, paddingBottom: 100 },
  profileCard: { 
    position: 'relative', 
    flexDirection: "row", 
    alignItems: "center", 
    borderRadius: 24, 
    padding: 20, 
    borderWidth: 1, 
    marginBottom: 20 
  },
  avatarOuter: { 
    width: 82, 
    height: 82, 
    borderRadius: 41, 
    borderWidth: 2, 
    justifyContent: "center", 
    alignItems: "center", 
    marginRight: 18,
    backgroundColor: 'rgba(0,0,0,0.05)'
  },
  name: { fontSize: 26, fontWeight: "800" },
  email: { fontSize: 14, marginTop: 4 },
  personality: { marginTop: 8, fontWeight: "700", letterSpacing: 1 },
  themeToggle: { 
    position: 'absolute', 
    top: 15, 
    right: 15, 
    padding: 8, 
    borderRadius: 12, 
  },
  logoutBtn: { 
    borderWidth: 1.5, 
    borderRadius: 30, 
    height: 48, 
    justifyContent: "center", 
    alignItems: "center", 
    marginBottom: 35 
  },
  logoutText: { fontWeight: "800", letterSpacing: 1 },
});