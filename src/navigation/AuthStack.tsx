import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '@navigation/types';
import { PlaceholderAuthScreen } from '@app/PlaceholderAuthScreen';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={PlaceholderAuthScreen} />
    </Stack.Navigator>
  );
}
