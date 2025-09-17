import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

export default function Navbar() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>speklio media</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
  },
  header: {
    alignItems: 'center',

    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomColor: '#E6E6E6',
    backgroundColor: '#FAFAFA',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
});
