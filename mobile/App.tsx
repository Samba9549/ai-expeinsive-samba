import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import ExpenseTrackerScreen from './src/screens/ExpenseTrackerScreen';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <StatusBar barStyle="dark-content" />
      <ExpenseTrackerScreen />
    </SafeAreaView>
  );
}
