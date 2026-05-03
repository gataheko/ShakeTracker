import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Text } from 'react-native';

import HomeScreen from './src/screens/HomeScreen';
import LogScreen from './src/screens/LogScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused }) => {
              const icons = { Home: '🏠', Log: '📋' };
              return (
                <Text style={{ fontSize: 18, opacity: focused ? 1 : 0.5 }}>
                  {icons[route.name]}
                </Text>
              );
            },
            tabBarActiveTintColor: '#3a86ff',
            tabBarInactiveTintColor: '#9ca3af',
            tabBarStyle: {
              borderTopColor: '#e5e7eb',
              paddingTop: 4,
              height: 60,
            },
            tabBarLabelStyle: { fontSize: 12, paddingBottom: 4 },
            headerShown: false,
          })}
        >
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="Log" component={LogScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
