import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';

// Composant de saisie réutilisable avec validation
export default function Input({ onSubmit, placeholder = "Entrez un titre" }) {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');
  
  // Valide et soumet la valeur saisie
  const ajouter = () => {
    if (inputValue.trim() === '') {
      setError('Ce champ ne peut pas être vide.');
      return;
    }
    setError('');
    onSubmit(inputValue.trim());
    setInputValue('');
  };
  
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <TextInput
          style={[styles.input, error && styles.inputError]}
          value={inputValue}
          onChangeText={(text) => {
            setInputValue(text);
            if (error) setError(''); 
          }}
          placeholder={placeholder}
          placeholderTextColor="#C2185B"
        />
        <TouchableOpacity style={styles.button} onPress={ajouter}>
          <Text style={styles.buttonText}>Ajouter</Text>
        </TouchableOpacity>
      </View>
      {error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
  },
  container: {
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
    maxWidth: 600,
    width: '95%',
  },
  input: {
    flex: 1,
    borderColor: '#E91E63',
    borderWidth: 2,
    marginRight: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#333',
  },
  inputError: {
    borderColor: '#F44336',
  },
  button: {
    backgroundColor: '#E91E63',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorContainer: {
    backgroundColor: '#FFEBEE',
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
    padding: 8,
    borderRadius: 6,
    marginHorizontal: 10,
    marginTop: 5,
    marginBottom: 10,
    maxWidth: 600,
    width: '95%',
  },
  errorText: {
    color: '#C62828',
    fontSize: 12,
  },
});

