import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AntDesign } from '@expo/vector-icons';

import { TokenContext } from '../Context/Context'; 

import HomeScreen from '../Screen/HomeScreen';
import SignInScreen from '../Screen/SignInScreen';
import SignUpScreen from '../Screen/SignUpScreen';
import SignOutScreen from '../Screen/SignOutScreen';
import NavigationTodo from './NavigationTodo';

const Tab = createBottomTabNavigator();

// Composant principal de navigation qui affiche différents écrans selon l'état d'authentification
export default function Navigation () {
  const [token] = useContext(TokenContext);

  return (
    <NavigationContainer>
      {/* Si pas de token : afficher les écrans de connexion/inscription */}
      {token == null ? (
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: 'steelblue',
            tabBarInactiveTintColor: 'gray',
          }}
        >
          <Tab.Screen 
            name='Connexion' 
            component={SignInScreen}
            options={{
              tabBarLabel: 'Connexion',
              tabBarIcon: ({color}) => (
                <AntDesign name='login' size={25} color={color} />
              ),
            }}
          />
          <Tab.Screen 
            name='Inscription' 
            component={SignUpScreen}
            options={{
              tabBarLabel: 'Inscription',
              tabBarIcon: ({color}) => (
                <AntDesign name='addusergroup' size={25} color={color} />
              ),
            }}
          />
        </Tab.Navigator>
      ) : (
        /* Si authentifié : afficher les écrans principaux de l'application */
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: 'steelblue',
            tabBarInactiveTintColor: 'gray',
          }}
        >
          <Tab.Screen 
            name='Accueil' 
            component={HomeScreen}
            options={{
              tabBarLabel: 'Accueil',
              tabBarIcon: ({color}) => (
                <AntDesign name='home' size={25} color={color} />
              ),
            }}
          />
          <Tab.Screen 
            name='Liste des tâches' 
            component={NavigationTodo}
            options={{
              tabBarLabel: 'Tâches',
              tabBarIcon: ({color}) => (
                <AntDesign name='book' size={25} color={color} />
              ),
            }}
          />
          <Tab.Screen 
            name='Deconnexion' 
            component={SignOutScreen}
            options={{
              tabBarLabel: 'Déconnexion',
              tabBarIcon: ({color}) => (
                <AntDesign name='logout' size={25} color={color} />
              ),
            }}
          />
        </Tab.Navigator>
      )}
    </NavigationContainer>
  );
}
