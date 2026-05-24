import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
  Alert,
  ActivityIndicator
} from "react-native";

import { useRouter, Stack, useNavigation } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { AppContext } from "../../context/AppContext";
import { Colors } from "../../constants/theme";
import { ENDPOINTS } from "../../src/config";

export default function ScenarioScreen({ category, title }) {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const router = useRouter();
  const navigation = useNavigation();

  const { isDarkMode } = useContext(AppContext);
  const currentTheme = isDarkMode ? Colors.dark : Colors.light;

  const fetchData = async () => {
    setLoading(true);

    try {
      const res = await fetch(
        `${ENDPOINTS.adminGetScenarios}?category=${category}&t=${Date.now()}`
      );

      const text = await res.text();

      console.log("FETCH:", text);

      const json = JSON.parse(text);

      setData(json.status === "success" ? json.data || [] : []);
    } catch (err) {
      console.log("FETCH ERROR:", err);
      Alert.alert("Error", "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    const unsubscribe = navigation.addListener("focus", () => {
      setTimeout(fetchData, 100);
    });

    return unsubscribe;
  }, [navigation]);

  const handleBack = () => {
    setTimeout(() => {
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace("/index_admin");
      }
    }, 50);
  };

  const handleDelete = (id) => {
    if (!id || deletingId) return;

    setTimeout(() => {
      Alert.alert("Confirm Delete", "Are you sure you want to delete this scenario?", [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              setDeletingId(id);

              const res = await fetch(
                ENDPOINTS.adminDeleteScenario,
                {
                  method: "POST",
                  headers: {
                    "Content-Type":
                      "application/x-www-form-urlencoded"
                  },
                  body: `id=${encodeURIComponent(id)}`
                }
              );

              const text = await res.text();

              console.log("DELETE RESPONSE:", text);

              if (!text) {
                Alert.alert(
                  "Error",
                  "Empty response from server"
                );
                return;
              }

              let json;

              try {
                json = JSON.parse(text);
              } catch {
                Alert.alert("PHP Error", text);
                return;
              }

              if (json.status === "success") {
                setData((prev) =>
                  prev.filter(
                    (item) =>
                      String(item.id) !== String(id)
                  )
                );
              } else {
                Alert.alert(
                  "Failed",
                  json.message || "Delete failed"
                );
              }
            } catch (err) {
              console.log("DELETE ERROR:", err);
              Alert.alert("Error", "Server error");
            } finally {
              setDeletingId(null);
            }
          }
        }
      ]);
    }, 50);
  };

  const filtered = data.filter(
    (item) =>
      item.title
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      item.context
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor:
            currentTheme.background
        }
      ]}
    >
      <Stack.Screen options={{ headerShown: false }} />

      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack}>
            <Ionicons
              name="arrow-back"
              size={24}
              color={currentTheme.text}
            />
          </TouchableOpacity>

          <Text
            style={[
              styles.title,
              { color: currentTheme.text }
            ]}
          >
            {title}
          </Text>
        </View>
      </SafeAreaView>

      <View style={styles.content}>
        <TextInput
          style={styles.search}
          placeholder="Search..."
          value={search}
          onChangeText={setSearch}
        />

        <TouchableOpacity
          style={styles.addBtn}
          onPress={() =>
            router.push(
              `/admin/add?category=${category}`
            )
          }
        >
          <Text
            style={{
              color: "#fff",
              fontWeight: "bold"
            }}
          >
            + Add
          </Text>
        </TouchableOpacity>

        {loading ? (
          <ActivityIndicator size="large" />
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={(item) =>
              String(item.id)
            }
            renderItem={({ item }) => (
              <View style={styles.card}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>
                    {item.title}
                  </Text>

                  <Text numberOfLines={2}>
                    {item.context}
                  </Text>
                </View>

                <View
                  style={{
                    flexDirection: "row",
                    gap: 10
                  }}
                >
                  <TouchableOpacity
                    onPress={() =>
                      router.push(
                        `/admin/add?id=${item.id}&category=${category}`
                      )
                    }
                  >
                    <Ionicons
                      name="pencil"
                      size={22}
                      color="#38BDF8"
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() =>
                      handleDelete(item.id)
                    }
                  >
                    {deletingId === item.id ? (
                      <ActivityIndicator
                        size="small"
                        color="#F43F5E"
                      />
                    ) : (
                      <Ionicons
                        name="trash"
                        size={22}
                        color="#F43F5E"
                      />
                    )}
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  safe: {
    paddingTop:
      Platform.OS === "android"
        ? StatusBar.currentHeight
        : 0
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 15
  },

  title: {
    fontSize: 20,
    fontWeight: "800"
  },

  content: {
    flex: 1,
    padding: 33
  },

  search: {
    padding: 15,
    borderRadius: 12,
    backgroundColor: "#E2E8F0",
    marginBottom: 15
  },

  addBtn: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20
  },

  card: {
    padding: 18,
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between"
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#38BDF8",
    marginBottom: 5
  }
});