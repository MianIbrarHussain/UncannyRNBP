import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useNavigationTheme } from '@navigation/theme';
import { NavigationContainer } from '@react-navigation/native';
import type { RootStackParamList } from '@navigation/types';
import { AuthStack } from './AuthStack';
import { MainStack } from './MainStack';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Root navigator: Auth stack (placeholder) and Main stack.
 * In a real app, auth state would determine which to show.
 */
export function RootNavigator() {
  const navTheme = useNavigationTheme();
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* For boilerplate we default to Main. Replace with auth gate to show Auth when not logged in. */}
        <Stack.Screen name="Main" component={MainStack} />
        <Stack.Screen name="Auth" component={AuthStack} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
