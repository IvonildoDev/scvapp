import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ThemeContext } from './ThemeContext';


import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FontAwesome5 } from '@expo/vector-icons';

import HomeScreen from './screens/HomeScreen';
import CadastroScreen from './screens/CadastroScreen';
import ListaScreen from './screens/ListaScreen';
import SobreScreen from './screens/SobreScreen';
// import ContatoScreen from './screens/ContatoScreen';
import EstatisticaScreen from './screens/EstatisticaScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  const [isDark, setIsDark] = useState(false);
  return (
    <ThemeContext.Provider value={{ isDark, setIsDark }}>
      <NavigationContainer>
        <Tab.Navigator
          initialRouteName="Home"
          screenOptions={({ route }) => ({
            tabBarIcon: ({ color, size }) => {
              let iconName;
              if (route.name === 'Home') iconName = 'home';
              else if (route.name === 'Cadastro') iconName = 'user-plus';
              else if (route.name === 'Lista') iconName = 'address-book';
              else if (route.name === 'Sobre') iconName = 'info-circle';
              else if (route.name === 'Contato') iconName = 'phone';
              return <FontAwesome5 name={iconName} size={size} color={color} solid />;
            },
            tabBarActiveTintColor: isDark ? '#FFD600' : '#2a5298',
            tabBarInactiveTintColor: isDark ? '#aaa' : 'gray',
            tabBarStyle: { backgroundColor: isDark ? '#181A20' : '#fff' },
          })}
        >
          <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Início' }} />
          <Tab.Screen name="Cadastro" component={CadastroScreen} options={{ title: 'Cadastrar' }} />
          <Tab.Screen name="Lista" component={ListaScreen} options={{ title: 'Visitantes' }} />
          <Tab.Screen name="Estatísticas" component={EstatisticaScreen} options={{
            title: 'Estatísticas',
            tabBarIcon: ({ color, size }) => (
              <FontAwesome5 name="chart-pie" size={size} color={color} solid />
            ),
          }} />
          <Tab.Screen name="Sobre" component={SobreScreen} options={{ title: 'Sobre' }} />
        </Tab.Navigator>
      </NavigationContainer>
    </ThemeContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
