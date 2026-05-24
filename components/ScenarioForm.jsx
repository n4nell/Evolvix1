import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export const TraitCounter = ({ label, value, onIncrement, onDecrement }) => (
  <View style={styles.counterContainer}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.controlBox}>
      <TouchableOpacity onPress={onDecrement}><Text style={styles.btnText}>-</Text></TouchableOpacity>
      <Text style={styles.valueText}>{value}</Text>
      <TouchableOpacity onPress={onIncrement}><Text style={styles.btnText}>+</Text></TouchableOpacity>
    </View>
  </View>
);

export const ScenarioForm = ({ title, decisionText, onSave, onDiscard }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>{title}</Text>
      
      <Text style={styles.inputLabel}>DECISION TEXT</Text>
      <TextInput 
        style={styles.textArea} 
        multiline 
        defaultValue={decisionText} 
      />

      <Text style={styles.sectionTitle}>TRAIT IMPACT VALUES</Text>
      <View style={styles.grid}>
        <TraitCounter label="Ego" value={-2} />
        <TraitCounter label="Empathy" value={0} />
        {/* Tambahkan sisa trait lainnya di sini */}
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.discardBtn} onPress={onDiscard}>
          <Text style={{color: '#fff'}}>Discard Changes</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveBtn} onPress={onSave}>
          <Text style={{color: '#fff'}}>Save Scenario</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: '#111827', padding: 20, borderRadius: 16, borderColor: '#1f2937', borderWidth: 1 },
  header: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 20 },
  textArea: { backgroundColor: '#1f2937', color: '#fff', padding: 15, borderRadius: 8, height: 100 },
  counterContainer: { width: '45%', marginBottom: 15 },
  controlBox: { flexDirection: 'row', backgroundColor: '#1f2937', padding: 10, borderRadius: 8, justifyContent: 'space-between' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  saveBtn: { backgroundColor: '#ec4899', padding: 15, borderRadius: 8, flex: 1, marginLeft: 10, alignItems: 'center' },
  discardBtn: { backgroundColor: '#0ea5e9', padding: 15, borderRadius: 8, flex: 1, alignItems: 'center' },
  buttonRow: { flexDirection: 'row', marginTop: 20 }
});