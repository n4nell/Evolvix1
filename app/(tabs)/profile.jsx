import React, { useContext, useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
  ActivityIndicator
} from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { AppContext } from "../../context/AppContext";
import { Colors } from "../../constants/theme";
import { ENDPOINTS } from "../../src/config";

export default function ProfileScreen() {
  const {
    profileData,
    userId,
    setUserRole,
    isDarkMode,
    setIsDarkMode
  } = useContext(AppContext);

  const router = useRouter();
  const theme = isDarkMode
    ? Colors.dark
    : Colors.light;

  const [personality, setPersonality] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const name =
    profileData?.user?.name || "User";

  const email =
    profileData?.user?.email ||
    "No email provided";

  useEffect(() => {
    const fetchPersonality =
      async () => {
        try {
          const response =
            await fetch(
              `${ENDPOINTS.getPersonality}?user_id=${userId}`
            );

          const text =
            await response.text();

          console.log(
            "PROFILE RESPONSE:",
            text
          );

          const data =
            JSON.parse(text);

          setPersonality(data);
        } catch (error) {
          console.log(error);
          setPersonality(null);
        } finally {
          setLoading(false);
        }
      };

    if (userId) {
      fetchPersonality();
    }
  }, [userId]);

  const handleLogout = () => {
    Alert.alert(
      "Confirm Logout",
      "Are you sure you want to log out of Evolvix?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: () => {
            setUserRole(null);
            router.replace(
              "/(auth)/login"
            );
          }
        }
      ]
    );
  };

  return (
    <ScrollView
      style={[
        styles.container,
        {
          backgroundColor:
            theme.background
        }
      ]}
      contentContainerStyle={
        styles.content
      }
    >
      <View
        style={[
          styles.profileCard,
          {
            backgroundColor:
              theme.card,
            borderColor:
              theme.border
          }
        ]}
      >
        <View
          style={[
            styles.avatarOuter,
            {
              borderColor:
                theme.accentBlue
            }
          ]}
        >
          <MaterialCommunityIcons
            name="account"
            size={48}
            color={
              theme.textMuted
            }
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text
            style={[
              styles.name,
              {
                color:
                  theme.text
              }
            ]}
          >
            {name}
          </Text>

          <Text
            style={[
              styles.email,
              {
                color:
                  theme.textMuted
              }
            ]}
          >
            {email}
          </Text>

          {loading ? (
            <ActivityIndicator
              size="small"
              color={
                theme.accentBlue
              }
            />
          ) : (
            <Text
              style={[
                styles.personality,
                {
                  color:
                    theme.accentBlue
                }
              ]}
            >
              {personality
                ? `${personality.mbti_code} - ${personality.personality}`
                : "Complete Test"}
            </Text>
          )}
        </View>

        <TouchableOpacity
          onPress={() =>
            setIsDarkMode(
              !isDarkMode
            )
          }
          style={[
            styles.themeToggle,
            {
              backgroundColor:
                theme.border
            }
          ]}
        >
          <MaterialCommunityIcons
            name={
              isDarkMode
                ? "weather-night"
                : "weather-sunny"
            }
            size={22}
            color={
              isDarkMode
                ? theme.accentBlue
                : theme.accentPink
            }
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[
          styles.logoutBtn,
          {
            borderColor:
              theme.accentPink
          }
        ]}
        onPress={handleLogout}
      >
        <Text
          style={[
            styles.logoutText,
            {
              color:
                theme.accentPink
            }
          ]}
        >
          LOGOUT
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  content: {
    padding: 24,
    paddingTop: 120
  },

  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 24,
    padding: 20,
    borderWidth: 1
  },

  avatarOuter: {
    width: 82,
    height: 82,
    borderRadius: 41,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 18
  },

  name: {
    fontSize: 22,
    fontWeight: "800"
  },

  email: {
    fontSize: 14,
    marginTop: 4
  },

  personality: {
    marginTop: 8,
    fontWeight: "700"
  },

  themeToggle: {
    position: "absolute",
    top: 15,
    right: 15,
    padding: 8,
    borderRadius: 12
  },

  logoutBtn: {
    borderWidth: 1.5,
    borderRadius: 30,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25
  },

  logoutText: {
    fontWeight: "800"
  }
});