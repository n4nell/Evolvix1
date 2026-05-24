import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AppContext } from '../../context/AppContext';
import { Colors } from '../../constants/theme';
import { ENDPOINTS } from '../../src/config';

export default function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const { isDarkMode } = useContext(AppContext);
  const theme = isDarkMode ? Colors.dark : Colors.light;

  const handleRegister = async () => {
    if (!username || !email || !password) return alert("Please fill in all fields");

    let formData = new FormData();
    formData.append('name', username);
    formData.append('email', email);
    formData.append('password', password);

    try {
        let response = await fetch(ENDPOINTS.register, {
          method: 'POST',
          body: formData,
        });
        let json = await response.json();

        if (json.status === "success") {
          alert("Registration successful!");
          router.push('/(auth)/login');
        } else {
          alert(json.message);
        }
    } catch (error) {
        console.error("Register Error:", error);
        alert("Check your network connection and server status.");
    }
  };

  return (
    <View style={[styles.screenContainer, { backgroundColor: theme.background }]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboardContainer}>
        <View style={styles.mainContainer}>
          
          <View style={styles.logoWrapper}>
            <Image source={require('../../assets/images/bg_logo.png')} style={styles.bgLogo} />
            <Image source={require('../../assets/images/evolvix.png')} style={styles.logoImage} />
          </View>
          
          <View style={styles.titleWrapper}>
            <Text style={[styles.title, { color: theme.text }]}>Create a New </Text>
            <MaskedView style={styles.maskedView} maskElement={<Text style={styles.title}>Account</Text>}>
              {/* Gradien tetap statis */}
              <LinearGradient colors={['#0D8FF2', '#F43F5E']} start={{x: 0, y: 0}} end={{x: 1, y: 0}} style={styles.gradient} />
            </MaskedView>
          </View>

          <View style={styles.formContainer}>
            <View style={styles.inputWrapper}>
              <MaterialCommunityIcons name="account-outline" size={20} color={theme.icon} style={styles.icon} />
              <TextInput 
                style={[styles.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]} 
                placeholder="Username" 
                placeholderTextColor={theme.textMuted} 
                value={username} 
                onChangeText={setUsername} 
              />
            </View>
            
            <View style={styles.inputWrapper}>
              <MaterialCommunityIcons name="email-outline" size={20} color={theme.icon} style={styles.icon} />
              <TextInput 
                style={[styles.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]} 
                placeholder="Email" 
                placeholderTextColor={theme.textMuted} 
                value={email} 
                onChangeText={setEmail} 
                keyboardType="email-address" 
              />
            </View>

            <View style={styles.inputWrapper}>
              <MaterialCommunityIcons name="lock-outline" size={20} color={theme.icon} style={styles.icon} />
              <TextInput 
                style={[styles.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]} 
                placeholder="Password" 
                placeholderTextColor={theme.textMuted} 
                secureTextEntry 
                value={password} 
                onChangeText={setPassword} 
              />
            </View>
            
            <TouchableOpacity onPress={handleRegister}>
              {/* Gradien tetap statis */}
              <LinearGradient colors={['#0D8FF2', '#F43F5E']} start={{x: 0, y: 0}} end={{x: 1, y: 0}} style={styles.signInButton}>
                <Text style={styles.buttonText}>Sign Up</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <Text style={[styles.footerText, { color: theme.textMuted }]}>
            Already have an account? <Text style={[styles.link, { color: theme.text }]} onPress={() => router.push('/(auth)/login')}>Sign In</Text>
          </Text>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: { flex: 1 },
  keyboardContainer: { flex: 1, alignItems: 'center' },
  mainContainer: { width: 380, minHeight: 700, padding: 24, alignItems: 'center', justifyContent: 'center' },
  logoWrapper: { width: 250, height: 180, marginBottom: 20, alignItems: 'center', justifyContent: 'center' },
  bgLogo: { position: 'absolute', width: 250, height: 180, resizeMode: 'contain' },
  logoImage: { width: 250, height: 160, zIndex: 1, resizeMode: 'contain' },
  titleWrapper: { flexDirection: 'row', justifyContent: 'center', marginBottom: 40 },
  title: { fontSize: 32, fontWeight: '700' },
  maskedView: { height: 40, width: 140 }, // Lebar disesuaikan agar tulisan "Account" tidak terpotong
  gradient: { flex: 1 },
  formContainer: { width: 322, gap: 16 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', width: '100%' },
  icon: { position: 'absolute', left: 16, zIndex: 1 },
  input: { width: '100%', height: 54, borderWidth: 1, borderRadius: 24, paddingLeft: 48, fontSize: 16 },
  signInButton: { height: 56, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
  footerText: { marginTop: 32, fontSize: 14 },
  link: { fontWeight: 'bold' }
});