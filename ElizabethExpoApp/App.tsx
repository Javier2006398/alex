import React from 'react';
import { StatusBar } from 'expo-status-bar';
import RomanticScreen from './src/screens/RomanticScreen';

export default function App() {
  return (
    <>
      <StatusBar style="dark" backgroundColor="#FEF7ED" />
      <RomanticScreen />
    </>
  );
}