// quiz/[category].tsx — versi fixed & clean
import React, { useState, useEffect, useContext, useMemo } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar, Platform,
  ActivityIndicator, ScrollView,
} from "react-native";
import { Stack, useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { AppContext } from "../../context/AppContext";
import { ENDPOINTS } from "../../src/config";

export default function QuizScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const category = params?.category || "IQ";

  const [scenarios, setScenarios] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const { handleUserChoiceSubmit, setProfileData } = useContext(AppContext);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${ENDPOINTS.getScenarios}?category=${category}`);
      const json = await res.json();
      const rawArray = Array.isArray(json.data) ? json.data : [];

      const normalized = rawArray.map((item) => {
        // ✅ FIX: Defensive choices mapping — support berbagai struktur API
        const rawChoices = item.choices || item.options || [];
        return {
          ...item,
          choices: rawChoices.map((opt, i) => ({
            id: opt.id ?? opt.option_id ?? `opt_${i}`,
            text: opt.text || opt.option_text || opt.label || "Pilihan",
            score: typeof opt.score === "number" ? opt.score : 10,
          })).filter((opt) => opt.text), // buang yang text-nya kosong
        };
      }).filter((item) => item.choices.length > 0); // buang soal tanpa opsi

      const shuffled = [...normalized].sort(() => Math.random() - 0.5);
      setScenarios(shuffled.slice(0, 5));
      setCurrentIndex(0);
    } catch (err) {
      console.error("FETCH ERROR:", err);
      setScenarios([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, [category]);

  const currentScenario = scenarios[currentIndex] ?? null;

  // ✅ options dijamin array, tidak pernah undefined
  const options = useMemo(() => currentScenario?.choices ?? [], [currentScenario]);

  const currentSelectedId = currentScenario
    ? selectedAnswers[currentScenario.id]?.id
    : null;

  const handleSelectOption = (option) => {
    if (!currentScenario) return;
    setSelectedAnswers((prev) => ({ ...prev, [currentScenario.id]: option }));
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex((p) => p - 1);
  };

  const handleNext = async () => {
    if (!currentScenario) return;
    const chosen = selectedAnswers[currentScenario.id];
    if (!chosen) {
      alert("Pilih jawaban terlebih dahulu!");
      return;
    }

    await handleUserChoiceSubmit?.(currentScenario.id, chosen);

    if (currentIndex < scenarios.length - 1) {
      setCurrentIndex((p) => p + 1);
    } else {
      const totalScore = scenarios
        .map((s) => selectedAnswers[s.id])
        .filter(Boolean)
        .reduce((sum, item) => sum + (item?.score ?? 0), 0);

      let result = { mbti: `${category}-C`, personality: "Reflective Explorer" };
      if (totalScore >= 40) result = { mbti: `${category}-A`, personality: "Strategic Leader" };
      else if (totalScore >= 25) result = { mbti: `${category}-B`, personality: "Balanced Thinker" };

      setProfileData?.((prev) => ({ ...prev, ...result }));
      router.replace("/quiz/results");
    }
  };

  // ── Loading & Empty States ──────────────────────────────────
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#F43F5E" />
      </View>
    );
  }

  if (!scenarios.length || !currentScenario) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>Tidak ada data kuis ditemukan.</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={fetchData}>
          <Text style={styles.retryText}>Coba Lagi</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === scenarios.length - 1;

  // ── Render ──────────────────────────────────────────────────
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <SafeAreaView style={{ paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.replace("/")} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Evolvix</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Progress bar */}
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, {
            width: `${((currentIndex + 1) / scenarios.length) * 100}%`
          }]} />
        </View>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.iconCircle}>
          <Ionicons name="brain" size={32} color="#F43F5E" />
        </View>

        <Text style={styles.scenarioTitle}>{currentScenario.title}</Text>
        <Text style={styles.scenarioCtx}>
          {currentScenario.context || "Baca skenario dan pilih respons terbaik."}
        </Text>

        <View style={styles.optionsContainer}>
          {options.length > 0 ? (
            options.map((opt, i) => {
              const isSelected = currentSelectedId === opt.id;
              // ✅ Warna bergantian; jumlah opsi bebas (AB, ABC, ABCD, dst.)
              const accent = i % 2 === 0 ? "#38BDF8" : "#EC4899";
              const letterBg = i % 2 === 0 ? "rgba(56,189,248,0.1)" : "rgba(236,72,153,0.1)";
              const letter = String.fromCharCode(65 + i); // A, B, C, D, ...

              return (
                <TouchableOpacity
                  key={opt.id}
                  activeOpacity={0.75}
                  style={[
                    styles.optCard,
                    { borderLeftColor: accent },
                    isSelected && styles.optCardSelected,
                  ]}
                  onPress={() => handleSelectOption(opt)}
                >
                  <View style={[styles.letterCircle, { backgroundColor: letterBg }]}>
                    <Text style={[styles.letterText, { color: accent }]}>{letter}</Text>
                  </View>
                  <Text style={styles.optText}>{opt.text}</Text>
                </TouchableOpacity>
              );
            })
          ) : (
            <Text style={styles.noOptsText}>Tidak ada opsi untuk soal ini.</Text>
          )}
        </View>
      </ScrollView>

      {/* ── Bottom Navigation ── */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={[styles.btnPrev, isFirst && styles.btnDisabled]}
          onPress={handlePrev}
          disabled={isFirst}
        >
          <Ionicons name="chevron-back" size={18} color={isFirst ? "#374151" : "#94A3B8"} />
          <Text style={[styles.btnPrevText, isFirst && { color: "#374151" }]}>Previous</Text>
        </TouchableOpacity>

        <Text style={styles.progressTxt}>{currentIndex + 1} / {scenarios.length}</Text>

        <TouchableOpacity style={styles.btnNext} onPress={handleNext}>
          <Text style={styles.btnNextText}>{isLast ? "Finish" : "Next"}</Text>
          <Ionicons name="chevron-forward" size={16} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0A0F14" },
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0A0F14" },
  emptyText: { color: "#fff", marginBottom: 15, fontSize: 15 },
  retryBtn: { backgroundColor: "#F43F5E", paddingVertical: 12, paddingHorizontal: 24, borderRadius: 12 },
  retryText: { color: "#fff", fontWeight: "bold" },

  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingVertical: 14 },
  backBtn: { width: 40, height: 40, justifyContent: "center" },
  headerTitle: { flex: 1, color: "#fff", textAlign: "center", fontSize: 22, fontWeight: "800" },

  progressBarTrack: { height: 3, backgroundColor: "#1E293B", marginHorizontal: 20, borderRadius: 2 },
  progressBarFill: { height: 3, backgroundColor: "#38BDF8", borderRadius: 2 },

  scrollContent: { paddingHorizontal: 24, paddingBottom: 110, alignItems: "center" },
  iconCircle: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: "#111827", borderWidth: 1,
    borderColor: "rgba(244,63,94,0.2)",
    justifyContent: "center", alignItems: "center",
    marginVertical: 22,
  },

  scenarioTitle: { color: "#fff", fontSize: 24, fontWeight: "800", textAlign: "center", marginBottom: 14 },
  scenarioCtx: { color: "#94A3B8", fontSize: 15, lineHeight: 24, textAlign: "center", marginBottom: 32, paddingHorizontal: 8 },

  optionsContainer: { width: "100%", gap: 12 },
  optCard: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#111827", borderRadius: 18,
    padding: 16, borderLeftWidth: 4,
    borderTopWidth: 1, borderRightWidth: 1, borderBottomWidth: 1,
    borderTopColor: "transparent", borderRightColor: "transparent", borderBottomColor: "transparent",
  },
  optCardSelected: {
    backgroundColor: "#1F2937",
    borderTopColor: "#38BDF8", borderRightColor: "#38BDF8", borderBottomColor: "#38BDF8",
    borderLeftColor: "#38BDF8",
  },
  letterCircle: { width: 40, height: 40, borderRadius: 20, justifyContent: "center", alignItems: "center", marginRight: 14 },
  letterText: { fontSize: 15, fontWeight: "700" },
  optText: { color: "#E2E8F0", fontSize: 15, fontWeight: "600", flex: 1, lineHeight: 21 },
  noOptsText: { color: "#64748B", textAlign: "center", marginTop: 20, fontSize: 14 },

  bottomNav: {
    position: "absolute", bottom: 0, left: 0, right: 0,
    height: 80, backgroundColor: "#0F172A",
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 24, borderTopWidth: 1, borderColor: "#1E293B",
  },
  btnPrev: { flexDirection: "row", alignItems: "center", gap: 4, paddingVertical: 10, paddingHorizontal: 4 },
  btnDisabled: { opacity: 0.3 },
  btnPrevText: { color: "#94A3B8", fontSize: 15, fontWeight: "700" },
  btnNext: {
    flexDirection: "row", alignItems: "center", gap: 6,
    backgroundColor: "#1E293B", paddingVertical: 12, paddingHorizontal: 20, borderRadius: 14,
  },
  btnNextText: { color: "#fff", fontSize: 15, fontWeight: "700" },
  progressTxt: { color: "#38BDF8", fontSize: 15, fontWeight: "800" },
});