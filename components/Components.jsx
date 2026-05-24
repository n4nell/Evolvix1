import React from 'react';
import { TouchableOpacity, Text, View, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export const CustomButton = ({ title, onPress, colors, style }) => {
  return (
    <TouchableOpacity onPress={onPress} style={[{ width: '100%', height: 50, borderRadius: 25 }, style]}>
      <LinearGradient 
        colors={colors || ['#0084FF', '#E966A0']} 
        start={{ x: 0, y: 0 }} 
        end={{ x: 1, y: 0 }} 
        style={{ flex: 1, justifyContent: 'center', alignItems: 'center', borderRadius: 25 }}
      >
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' }}>
          {title}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export const OutlinedButton = ({ title, onPress, themeColor }) => {
  return (
    <TouchableOpacity 
      onPress={onPress} 
      style={{ 
        width: '100%', 
        height: 50, 
        borderRadius: 25, 
        borderWidth: 2, 
        borderColor: themeColor.accentBlue, 
        justifyContent: 'center', 
        alignItems: 'center' 
      }}
    >
      <Text style={{ color: themeColor.accentBlue, fontSize: 16, fontWeight: 'bold' }}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export const InputField = ({ icon, placeholder, secureTextEntry, themeColor, value, onChangeText, keyboardType }) => {
  return (
    <View 
      style={{ 
        backgroundColor: themeColor.surface, 
        borderColor: themeColor.border, 
        borderWidth: 1, 
        borderRadius: 16, 
        height: 56, 
        marginBottom: 16, 
        paddingHorizontal: 16, 
        justifyContent: 'center' 
      }}
    >
      <TextInput 
        placeholder={placeholder} 
        placeholderTextColor={themeColor.textMuted} 
        secureTextEntry={secureTextEntry}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType || 'default'}
        autoCapitalize="none"
        style={{ color: themeColor.text, fontSize: 16 }}
      />
    </View>
  );
};