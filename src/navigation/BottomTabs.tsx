import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import images from '../images';
import HomeScreen from '../screens/HomeScreen';
import RecordWebsiteScreen from '../screens/RecordWebsiteScreen';
import AbdRecordWebsiteScreen from '../screens/AbdRecordWebsite';
import Record from '../screens/Record';
import AbdRecord from '../screens/AbdRecord';
import { Image } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function RecordsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="RecordWebsite" component={RecordWebsiteScreen} />
      <Stack.Screen name="Record" component={Record} />
    </Stack.Navigator>
  );
}

function AbdRecordsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="AbdRecordWebsite"
        component={AbdRecordWebsiteScreen}
      />
      <Stack.Screen name="AbdRecord" component={AbdRecord} />
    </Stack.Navigator>
  );
}

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={() => ({
        headerShown: false,
        tabBarActiveTintColor: '#007bff',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Image
              source={images.home}
              style={{
                width: 30,
                height: 30,
                tintColor: color,
              }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Records"
        component={RecordsStack}
        options={{
          tabBarIcon: ({ color }) => (
            <Image
              source={images.record}
              style={{
                width: 30,
                height: 30,
                tintColor: color,
              }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="AbandonedRecord"
        component={AbdRecordsStack}
        options={{
          title: 'Abandoned',
          tabBarIcon: ({ color }) => (
            <Image
              source={images.abandoned}
              style={{
                width: 30,
                height: 30,
                tintColor: color,
              }}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
