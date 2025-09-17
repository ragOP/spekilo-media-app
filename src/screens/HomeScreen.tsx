import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import Navbar from '../components/Navbar';

export default function HomeScreen({ navigation }: { navigation: any }) {
  return (
    <View style={styles.container}>
      <Navbar />
      <View style={styles.box}>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('Records', { screen: 'RecordWebsite' })
          }
        >
          <Text style={styles.boxText}>Record</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.box}>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('AbandonedRecord', {
              screen: 'AbdRecordWebsite',
            })
          }
        >
          <Text style={styles.boxText}>Abandoned Record</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 12,
    marginVertical: 12,
    marginHorizontal: 16,
    elevation: 3,
    shadowColor: '#000', // iOS shadow
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  boxText: {
    fontSize: 18,
    fontWeight: '500',
    marginLeft: 12,
    color: '#333',
  },
});
