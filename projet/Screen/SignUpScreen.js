import React, { useState, useContext } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { TokenContext, UsernameContext } from '../Context/Context';
import { signUp } from '../API/sign';

export default function SignUpScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [copyPassword, setCopyPassword] = useState('');

  const [, setToken] = useContext(TokenContext);
  const [, setUsernameContext] = useContext(UsernameContext);

  // Fonction de soumission du formulaire
  const handleSubmit = () => {
    setError('');
    // Validation des champs du formulaire
    if (username == '') {
      setError("Veuillez entrer un nom d'utilisateur");
      return;
    }
    if(password == ''){
      setError("Veuillez entrer un mot de passe");
      return;
    }
    if(copyPassword == ''){
      setError("Veuillez confirmer votre mot de passe");
      return;
    }
    if (password != copyPassword){
      setError("Les mots de passe sont différents. Réessayez !");
      return;
    } 
    
    signUp(username, password)
      .then(token => {
        setToken(token);
        setUsernameContext(username);
        setError(null);
      })
      .catch(err => {
        setError(err.message);
      });
  };

  return (
    <View style={styles.container}>
      
      <Text style={styles.titre}>Créer un compte</Text>
      {/* Champ du nom d'utilisateur */}
      <View style={styles.formulaire}>
        <TextInput
          value={username}
          onChangeText={setUsername}
          placeholder="Nom d'utilisateur"
          autoCapitalize='none'
          style={styles.input}
        />
        {/* Champ de mot de passe  */}
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder='Mot de passe'
          secureTextEntry
          style={styles.input}
        />
        <TextInput
          style={styles.input}
          onChangeText={setCopyPassword}
          secureTextEntry
          value={copyPassword}
          placeholder='Confirmer le mot de passe'
        />
        {error && <Text style={styles.erreur}>{error}</Text>}

        <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
          <Text style={styles.btnTxt}>S'inscrire</Text>
        </TouchableOpacity>

	{/* Lien vers la page de connexion si l'utilisateur a deja un compte */}
        <TouchableOpacity onPress={() => navigation.navigate('Connexion')}>
          <Text style={styles.link}>Avez-vous déjà un compte? Se connecter</Text>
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

