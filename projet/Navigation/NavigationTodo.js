import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TodoListsScreen from '../Screen/TodoListsScreen';
import TodoListsDetailsScreen from '../Screen/TodoListsDetailsScreen';

const Stack = createNativeStackNavigator();

// Navigation en pile pour les écrans de todo 
function NavigationTodo() {
  return (
    <Stack.Navigator initialRouteName='List'>
      <Stack.Screen name='List' component={TodoListsScreen} options={{ title: 'Ma liste' }} />
      <Stack.Screen name='Details' component={TodoListsDetailsScreen} options={{ title: 'Détails de la liste' }} />
    </Stack.Navigator>
  );
}

export default NavigationTodo;
