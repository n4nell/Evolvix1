import React, { useState, useEffect, useContext } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet,
  StatusBar, Platform,
  ActivityIndicator, ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { AppContext } from "../../context/AppContext";
import { Colors } from "../../constants/theme";
import { ENDPOINTS } from "../../src/config";

export default function AddEditLayout() {
  const router = useRouter(); const params = useLocalSearchParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const category = Array.isArray(params.category) ? params.category[0] : params.category;
  const isEditMode = Boolean(id);

  const { isDarkMode } = useContext(AppContext);
  const currentTheme = isDarkMode ? Colors.dark : Colors.light;

  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(false);
  const [formData, setFormData] = useState({ title: "", category: category || "", type: "", context: "", options: [{ text: "" }] });

  useEffect(() => {
    if (!isEditMode || !id) return;
    const fetchDetail = async () => {
      setFetchingData(true);
      try {
        const res = await fetch(`${ENDPOINTS.adminGetScenarios}?id=${id}&t=${Date.now()}`);
        const text = await res.text();
        let json; try { json = JSON.parse(text); } catch { console.log("INVALID JSON:", text); Alert.alert("Error", "Server response invalid"); return; }

        const scenario = json?.data;
        if (!scenario) { Alert.alert("Error", "Data not found"); return; }

        let options = [{ text: "" }];
        if (Array.isArray(scenario.options)) {
          options = scenario.options.map((o) => ({ text: typeof o === "object" ? o.text || "" : String(o) }));
        }
        setFormData({ title: scenario.title || "", category: scenario.category || category || "", type: scenario.type || "", context: scenario.context || "", options });
      } catch (err) { console.log("FETCH ERROR:", err); Alert.alert("Error", "Failed to load data"); } 
      finally { setFetchingData(false); }
    };
    fetchDetail();
  }, [id, isEditMode, category]);

  const updateOption = (index, text) => {
    const updated = [...formData.options]; updated[index].text = text;
    setFormData({ ...formData, options: updated });
  };
  const addOption = () => setFormData((prev) => ({ ...prev, options: [...prev.options, { text: "" }] }));
  const removeOption = (index) => setFormData((prev) => ({ ...prev, options: prev.options.filter((_, i) => i !== index) }));

  const handleSave = async () => {
    if (!formData.title || !formData.type || !formData.context) { Alert.alert("Error", "Please fill all required fields"); return; }
    const validOptions = formData.options.filter((o) => o.text.trim() !== "");
    if (validOptions.length === 0) { Alert.alert("Error", "Add at least one option"); return; }

    setLoading(true);
    try {
      const data = new FormData();
      data.append("title", formData.title); data.append("category", formData.category);
      data.append("type", formData.type); data.append("context", formData.context);
      data.append("options", JSON.stringify(validOptions.map((o) => o.text)));

      let url = ENDPOINTS.adminAddScenario;
      if (isEditMode) { data.append("id", id); url = ENDPOINTS.adminEditScenario; }

      const res = await fetch(url, { method: "POST", body: data });
      const text = await res.text();
      let json; try { json = JSON.parse(text); } catch { console.log("SAVE INVALID JSON:", text); Alert.alert("Error", "Server error response"); return; }

      if (json?.status === "success") { router.back(); } 
      else { Alert.alert("Failed", json?.message || "Save failed"); }
    } catch (err) { console.log("SAVE ERROR:", err); Alert.alert("Connection Error"); } 
    finally { setLoading(false); }
  };

  if (fetchingData) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#38BDF8" />
        <Text style={{ color: currentTheme.text }}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <SafeAreaView>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={currentTheme.text} /></TouchableOpacity>
          <Text style={[styles.header, { color: currentTheme.text }]}>{isEditMode ? "Edit Scenario" : "Add Scenario"}</Text>
        </View>

        <TextInput style={styles.input} placeholder="Title" value={formData.title} onChangeText={(t) => setFormData({ ...formData, title: t })} />
        <TextInput style={styles.input} placeholder="Type" value={formData.type} onChangeText={(t) => setFormData({ ...formData, type: t })} />
        <TextInput style={[styles.input, styles.textArea]} placeholder="Context" multiline value={formData.context} onChangeText={(t) => setFormData({ ...formData, context: t })} />

        {formData.options.map((opt, i) => (
          <View key={i} style={styles.optionRow}>
            <TextInput style={[styles.input, { flex: 1 }]} placeholder={`Option ${i + 1}`} value={opt.text} onChangeText={(t) => updateOption(i, t)} />
            <TouchableOpacity onPress={() => removeOption(i)}><Ionicons name="trash" size={22} color="red" /></TouchableOpacity>
          </View>
        ))}

        <TouchableOpacity style={[styles.addBtn, { borderColor: currentTheme.text }]} onPress={addOption}>
          <Text style={{ fontWeight: "600", color: currentTheme.text }}>+ Add Option</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveText}>{isEditMode ? "Update" : "Save"}</Text>}
        </TouchableOpacity>
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  center: { justifyContent: "center", alignItems: "center" },
  headerRow: { flexDirection: "row", alignItems: "center", marginBottom: 25, marginTop: 40 },
  header: { fontSize: 24, fontWeight: "bold", marginLeft: 15 },
  input: { backgroundColor: "#E2E8F0", padding: 15, borderRadius: 12, marginBottom: 15 },
  textArea: { height: 120, textAlignVertical: "top" },
  optionRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  addBtn: { padding: 15, alignItems: "center", borderWidth: 1, borderRadius: 12, marginBottom: 20, width: "100%" },
  saveBtn: { backgroundColor: "#007AFF", padding: 18, borderRadius: 12, alignItems: "center" },
  saveText: { color: "#fff", fontWeight: "bold" }
});