import React from 'react';
import { AuthProvider } from './src/context/AuthContext';
import { TicketProvider } from './src/context/TicketContext';
import AppNavigator from './src/navigation/AppNavigator';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    <AuthProvider>
      <TicketProvider>
        <AppNavigator />
        <StatusBar style="auto" />
      </TicketProvider>
    </AuthProvider>
  );
}
