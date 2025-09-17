import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import BottomTabs from './BottomTabs';
import RecordWebsiteScreen from '../screens/RecordWebsiteScreen';
import AbdRecordWebsiteScreen from '../screens/AbdRecordWebsite';
import Record from '../screens/Record';
import AbdRecord from '../screens/AbdRecord';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Main"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Main" component={BottomTabs} />
      <Stack.Screen name="RecordWebsite" component={RecordWebsiteScreen} />
      <Stack.Screen
        name="AbdRecordWebsite"
        component={AbdRecordWebsiteScreen}
      />
      <Stack.Screen name="Record" component={Record} />
      <Stack.Screen name="AbdRecord" component={AbdRecord} />
    </Stack.Navigator>
  );
}
