import React, { useState, useContext } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { TokenContext, UsernameContext } from '../Context/Context';
import { signIn } from '../API/sign';

export default function SignInScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  // Utilisation des contextes pour stocker le token et le nom d'utilisateur
  const [, setToken] = useContext(TokenContext);
  const [, setUsernameContext] = useContext(UsernameContext);

  // Fonction appele lors de la soumission du formulaire de connexion
  const handleSubmit = () => {
    if (username == '') {
      setError("Veuillez entrer un nom d'utilisateur");
      return;
    }
    if(password == ''){
      setError("Veuillez entrer un mot de passe");
      return;
    }

    signIn(username, password)
      .then(token => {
        setToken(token);
        setUsername(username);
        setUsernameContext(username);
      })
      .catch(err => {
        setError(err.message);
      });
  };


  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Se connecter</Text>
      <View style={styles.formulaire}>
         {/* Champ de saisie pour le nom d'utilisateur */}
        <TextInput
          value={username}
          onChangeText={setUsername}
          placeholder="Nom d'utilisateur"
          autoCapitalize='none'
          style={styles.input}
        />
         {/* Champ de saisie pour le mot de passe */}
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder='Mot de passe'
          secureTextEntry
          style={styles.input}
        />
        {error ? <Text style={styles.erreur}>{error}</Text> : null}
      
        {/* Bouton de soumission pour la connexion */}
        <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
          <Text style={styles.btnTxt}>Connexion</Text>
        </TouchableOpacity>

	{/* Lien vers la page d'inscription */}
        <TouchableOpacity onPress={() => navigation.navigate('Inscription')}>
          <Text style={styles.link}>Première connexion? Inscrivez-vous</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f4f7',
    padding: 20,
  },
  titre: {
    fontSize: 30,
    fontWeight: '700',
    color: '#4B4B4B',
    marginBottom: 20,
    textAlign: 'center',
  },
  formulaire: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 15,
    width: '85%',
    maxWidth: '500px',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 15,
    paddingLeft: 15,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  btn: {
    backgroundColor: '#E91E63',
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  btnTxt: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  erreur: {
    color: 'red',
    marginBottom: 10,
    textAlign: 'center',
  },
  link: {
    color: 'blue',
    textAlign: 'center',
    marginTop: 15,
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});

