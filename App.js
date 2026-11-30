import React from 'react';
import { SafeAreaView, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>BLACKLINE STUDIOS MOBILE INITIALIZED</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#131313',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#ECBF84',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 1.5,
  },
});
