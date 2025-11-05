import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MainScreen } from './src/screens/MainScreen';
import { COLORS } from './src/utils/constants';
import { storageService } from './src/services/StorageService';

// Create navigation stack
const Stack = createNativeStackNavigator();

export default function App() {
  // Initialize storage on app start
  React.useEffect(() => {
    const initializeStorage = async () => {
      try {
        await storageService.initialize();
        console.log('Storage initialized successfully');
      } catch (error) {
        console.error('Failed to initialize storage:', error);
      }
    };

    initializeStorage();
  }, []);

  return (
    <NavigationContainer>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.parchment.background}
        translucent={false}
      />

      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: COLORS.parchment.background,
          },
          animation: 'fade',
        }}
      >
        <Stack.Screen
          name="Main"
          component={MainScreen}
          options={{
            title: 'Thou2Now',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}