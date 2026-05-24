import React, { useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { AppContext } from '../../context/AppContext';
import { Colors } from '../../constants/theme'; 

const MOCK_HISTORY = [
  { scenario_id: 'Teman Tidak Tepat Janji', date: '2026-01-24' },
  { scenario_id: 'Deadline Mendadak', date: '2026-01-20' },
  { scenario_id: 'Konflik Tim', date: '2026-01-15' },
];

export default function History({ navigation }) {
  const context = useContext(AppContext);
  
  const { currentUser, history, isDarkMode } = context || {};
  
  const theme = isDarkMode ? Colors.dark : Colors.light;

  const dataToDisplay = history && history.length > 0 ? history : MOCK_HISTORY;
  const personality = currentUser?.mbti || 'INFJ-T';
  const mode = currentUser?.mode || 'Analytical';

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const renderHeader = () => (
    <View style={styles.headerArea}>
      <Text style={[styles.archetypeName, { color: theme.accentBlue }]}>{personality}</Text>
      <View style={[styles.modePill, { backgroundColor: theme.card, borderColor: theme.accentBlue }]}>
        <Text style={[styles.modeText, { color: theme.accentBlue }]}>{mode.toUpperCase()} MODE</Text>
      </View>
      <Text style={[styles.title, { color: theme.text }]}>History</Text>
      <Text style={[styles.subtitle, { color: theme.textMuted }]}>View your scenario history and detailed trait score changes.</Text>
      
      <View style={styles.summaryRow}>
        <Text style={[styles.summaryText, { color: theme.textMuted }]}>COMPLETED SCENARIOS</Text>
        <View style={[styles.badge, { backgroundColor: theme.card }]}>
          <Text style={[styles.badgeText, { color: theme.accentBlue }]}>{dataToDisplay.length} TOTAL</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FlatList
        data={dataToDisplay}
        keyExtractor={(item, index) => `${item.scenario_id || index}-${index}`}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('HistoryDetail', { item })}
          >
            <View style={[styles.iconCircle, { backgroundColor: isDarkMode ? '#2D1B28' : '#FCE7F3' }]}>
              <Text style={styles.check}>✓</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.cardTitle, { color: theme.text }]}>{item.scenario_id}</Text>
              <Text style={[styles.cardDate, { color: theme.textMuted }]}>Completed on {formatDate(item.date)}</Text>
            </View>
            <Text style={[styles.arrow, { color: theme.textMuted }]}>›</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  listContent: { paddingHorizontal: 24, paddingTop: 135, paddingBottom: 30 },
  headerArea: { marginBottom: 20 },
  archetypeName: { fontSize: 17, fontWeight: '800', letterSpacing: 2 },
  modePill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, alignSelf: 'flex-start', marginTop: 8, marginBottom: 8, borderWidth: 1 },
  modeText: { fontSize: 10, fontWeight: '900', letterSpacing: 1.2 },
  title: { fontSize: 40, fontWeight: '900', marginTop: 6 },
  subtitle: { fontSize: 15, marginTop: 8, lineHeight: 22 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 30, marginBottom: 10 },
  summaryText: { fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  badge: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  badgeText: { fontWeight: '900', fontSize: 12 },
  card: { flexDirection: 'row', alignItems: 'center', borderRadius: 22, padding: 18, marginBottom: 15, borderWidth: 1 },
  iconCircle: { width: 52, height: 52, borderRadius: 26, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  check: { color: '#F472B6', fontWeight: '900', fontSize: 22 },
  cardTitle: { fontWeight: '800', fontSize: 16 },
  cardDate: { fontSize: 13, marginTop: 5 },
  arrow: { fontSize: 26, fontWeight: '800', marginLeft: 10 }
});