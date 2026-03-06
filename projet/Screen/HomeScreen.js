import React, { useContext } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { UsernameContext } from '../Context/Context';

// HomeScreen pour afficher un message de bienvenue et le nom d'utilisateur
export default function HomeScreen() {
  const [username, setUsername] = useContext(UsernameContext);
  
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.welcomeTxt}>Bienvenue !</Text>

	{/* Affichage du nom d'utilisateur */}
        <Text style={styles.usernameTxt}>
          Vous êtes connecté(e) en tant que <Text style={styles.username}>{username} !</Text>
        </Text>
        
        {/* Affichage de l'image */}
        <Image
          source={require('../assets/todo.png')}
          style={styles.img}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f7', 
    padding: 16,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeTxt: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#E91E63', 
    marginBottom: 12,
  },
  usernameTxt: {
    fontSize: 18,
    color: '#C2185B', 
    marginBottom: 30,
  },
  username: {
    fontWeight: 'bold',
    color: '#E91E63',
  },
  img: {
    width: 500,
    height: 500,
    marginTop: 20,
  },
});

