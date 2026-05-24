import React from 'react';
import { Stack } from 'expo-router';

export default function QuizLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index_quiz" />
      <Stack.Screen name="results" />
      <Stack.Screen name="aq" />
      <Stack.Screen name="eq" />
      <Stack.Screen name="iq" />
      <Stack.Screen name="sq" />
    </Stack>
  );
}