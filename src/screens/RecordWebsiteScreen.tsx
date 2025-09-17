import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Navbar from '../components/Navbar';
import React from 'react';

const websites = [
  { label: 'EasyAstro', key: 'easyastro' },
  { label: 'EasyAstro SoulMate', key: 'easyastrosister2' },
  { label: 'Signature', key: 'signature' },
  { label: 'Astrasoul', key: 'astrasoul' },
  { label: 'Astrasoul love', key: 'astrasoullove' },
];

export default function RecordWebsiteScreen({
  navigation,
}: {
  navigation: any;
}) {
  return (
    <View style={styles.container}>
      <Navbar />
      <View style={styles.grid}>
        {websites.map(site => (
          <TouchableOpacity
            key={site.key}
            style={styles.square}
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate('Record', {
                siteKey: site.key,
                siteLabel: site.label,
              })
            }
          >
            <Text style={styles.title}>{site.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  square: {
    width: '48%',
    aspectRatio: 1,
    borderRadius: 14,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.06)',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
    paddingHorizontal: 8,
  },
});
