import React, { useEffect, useState, useContext } from 'react';
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, TextInput, StyleSheet, Image, Alert } from 'react-native';
import { UsernameContext, TokenContext } from '../Context/Context';
import { getTodos, createTodo, updateTodo, deleteTodo } from '../API/todo';
import Input from '../components/UI/Input';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function TodoListDetailsScreen({ route }) {
  const [username] = useContext(UsernameContext);
  const [token] = useContext(TokenContext);

  const listId = route.params.id;
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTodo, setNewTodo] = useState('');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');
  const [filtre, setFiltre] = useState('all');

  useEffect(() => {
    chargerTodos();
  }, []);

  useEffect(() => {
    if (todos.length > 0) {
      sauvegarderImages();
    }
  }, [todos]);

  const chargerTodos = () => {
    setLoading(true);
    getTodos(listId, token)
      .then((data) => {
        chargerImages(data);
        setLoading(false);
      })
      .catch((err) => {
        Alert.alert('Erreur', 'Impossible de charger les tâches');
        setLoading(false);
      });
  };

  // Sauvegarder toutes les images des taches dans AsyncStorage
  const sauvegarderImages = async () => {
    try {
      var imgs = {};
      todos.forEach(todo => {
        if (todo.imageUri) {
          imgs[todo.id] = todo.imageUri;
        }
      });
      await AsyncStorage.setItem(`todoImages_${listId}`, JSON.stringify(imgs));
    } catch (error) {
      console.log(error);
    }
  };

  const sauvegarderUneImage = async (todoId, img) => {
    try {
      const data = await AsyncStorage.getItem(`todoImages_${listId}`);
      const imgs = data ? JSON.parse(data) : {};
      imgs[todoId] = img;
      await AsyncStorage.setItem(`todoImages_${listId}`, JSON.stringify(imgs));
    } catch (error) {
      Alert.alert('Erreur', "Impossible de sauvegarder l'image");
    }
  };

  const chargerImages = async (fetchedTodos) => {
    try {
      const data = await AsyncStorage.getItem(`todoImages_${listId}`);
      
      if (data) {
        const imgs = JSON.parse(data);
        const todosAvecImages = fetchedTodos.map(todo => ({
          ...todo,
          imageUri: imgs[todo.id] || todo.imageUri
        }));
        setTodos(todosAvecImages);
      } else {
        setTodos(fetchedTodos);
      }
    } catch (error) {
      setTodos(fetchedTodos);
    }
  };

  const ajouterTache = (contenu) => {
    createTodo(contenu, listId, token)
      .then((newTodo) => {
        setTodos((prev) => [...prev, newTodo]);
        setNewTodo('');
      })
      .catch((err) => {
        Alert.alert('Erreur', "Impossible d'ajouter la tâche");
      });
  };

  // Fonction pour selectionner une image depuis la galerie
  const choisirImage = async (todoId) => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permission.granted === false) {
      Alert.alert('Permission refusée', "L'accès à la galerie est requis !");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const nouveauxTodos = todos.map(todo =>
        todo.id === todoId ? { ...todo, imageUri: result.uri } : todo
      );
      setTodos(nouveauxTodos);
      
      await sauvegarderUneImage(todoId, result.uri);
    }
  };

  const toggleFait = (todoId, fait, content) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === todoId ? { ...todo, done: !todo.done } : todo
      )
    );
    updateTodo(todoId, content, !fait, token)
      .then((maj) => {
        setTodos((prev) =>
          prev.map((todo) =>
            todo.id === todoId ? { ...todo, done: maj.done } : todo
          )
        );
      })
      .catch((err) => {
        Alert.alert('Erreur', 'Impossible de mettre à jour la tâche');
        setTodos((prev) =>
          prev.map((todo) =>
            todo.id === todoId ? { ...todo, done: fait } : todo
          )
        );
      });
  };
  
  // Supprimer une tache
  const supprimer = (todoId) => {
    deleteTodo(todoId, token)
      .then((deleted) => {
        if (deleted > 0) {
          setTodos((prev) => prev.filter((todo) => todo.id !== todoId));
        }
      })
      .catch((err) => {
        Alert.alert('Erreur', 'Impossible de supprimer la tâche');
      });
  };

  // Filtrer les taches selon leur statut
  const filtrerTodos = (f) => {
    if (f === 'done') {
      return todos.filter((todo) => todo.done);
    }
    if (f === 'pending') {
      return todos.filter((todo) => !todo.done);
    }
    return todos;
  };

  const todosFiltres = filtrerTodos(filtre);


  // Modifier une tache
  const modifier = (todoId, content) => {
    setEditId(todoId);
    setEditText(content);
  };

  // Sauvegarder les modifications d'une tache
  const sauvegarder = (todoId) => {
    if (editText.trim() === '') {
      Alert.alert('Erreur', 'Veuillez entrer du contenu');
      return;
    }

    updateTodo(todoId, editText, todos.find(t => t.id === todoId).done, token)
      .then(updated => {
        setTodos(prev =>
          prev.map(t =>
            t.id === todoId ? updated : t
          )
        );
        setEditId(null);
        setEditText('');
      })
      .catch(err => {
        Alert.alert('Erreur', 'Impossible de sauvegarder les modifications');
      });
  };


  // Calcul du progres en pourcentage (taches terminées / total)
  const nbCompletes = todos.filter((t) => t.done).length;
  const nbTotal = todos.length;
  const pourcentage = nbTotal === 0 ? 0 : (nbCompletes / nbTotal) * 100;

  if (loading) {
    return (
      <View style={styles.chargement}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Tâches</Text>
      <Text style={styles.compteur}>Tâches réalisées: {nbCompletes} sur {nbTotal}</Text>

      <View style={styles.barreProgressionContainer}>
        <View style={styles.barreFond}>
          <View style={[styles.barreRemplie, { width: `${pourcentage}%` }]} />
        </View>
        <Text style={styles.textePourcentage}>{Math.round(pourcentage)}%</Text>
      </View>

      <View style={styles.filtres}>
        <TouchableOpacity style={styles.btnFiltre} onPress={() => setTodos(todos.map(t => ({ ...t, done: true })))}>
          <Text style={styles.btnFiltreTxt}>Tout cocher</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnFiltre} onPress={() => setTodos(todos.map(t => ({ ...t, done: false })))}>
          <Text style={styles.btnFiltreTxt}>Tout décocher</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnFiltre} onPress={() => setFiltre('done')}>
          <Text style={styles.btnFiltreTxt}>Tâches terminées</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnFiltre} onPress={() => setFiltre('pending')}>
          <Text style={styles.btnFiltreTxt}>Tâches en cours</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnFiltre} onPress={() => setFiltre('all')}>
          <Text style={styles.btnFiltreTxt}>Tout afficher</Text>
        </TouchableOpacity>
      </View>

      <Input
        value={newTodo}
        onChangeText={setNewTodo}
        onSubmit={ajouterTache}
        placeholder="Ajouter une nouvelle tâche..."
      />

      <FlatList
        data={todosFiltres}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            {editId === item.id ? (
              <View>
                <TextInput
                  style={styles.inputEdit}
                  value={editText}
                  onChangeText={setEditText}
                />
                <TouchableOpacity style={styles.btn} onPress={() => sauvegarder(item.id)}>
                  <Text style={styles.btnTxt}>Enregistrer</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View>
                <Text style={[styles.tache, item.done && styles.fait]}>
                  {item.content}
                </Text>

                <TouchableOpacity onPress={() => choisirImage(item.id)} style={styles.btnImg}>
                  <Text style={styles.btnImgTxt}>Ajouter une image</Text>
                </TouchableOpacity>

                {item.imageUri && (
                  <Image source={{ uri: item.imageUri }} style={styles.img} />
                )}

                <View style={styles.actions}>
                  <TouchableOpacity 
                    style={styles.btn} 
                    onPress={() => toggleFait(item.id, item.done, item.content)}
                  >
                    <Text style={styles.btnTxt}>
                      {item.done ? "Marquer comme non fait" : "Marquer comme fait"}
                    </Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={styles.btn} 
                    onPress={() => modifier(item.id, item.content)}
                  >
                    <Text style={styles.btnTxt}>Modifier</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={[styles.btn, styles.btnDelete]} 
                    onPress={() => supprimer(item.id)}
                  >
                    <Text style={styles.btnDeleteTxt}>Supprimer</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        )}
        contentContainerStyle={styles.liste}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f0f4f7',
  },
  chargement: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titre: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  compteur: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },
  barreProgressionContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  barreFond: {
    width: '90%',
    height: 30,
    backgroundColor: '#e6e6e6',
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 10,
  },
  barreRemplie: {
    height: '100%',
    backgroundColor: '#3b5998',
    borderRadius: 15,
  },
  textePourcentage: {
    fontSize: 18,
    fontWeight: '600',
    color: '#3b5998',
  },
  filtres: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    marginBottom: 20,
  },
  btnFiltre: {
    backgroundColor: '#E91E63',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginBottom: 5,
  },
  btnFiltreTxt: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  liste: {
    paddingBottom: 16,
  },
  item: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
    maxWidth: 600,
    alignSelf: 'center',
    width: '95%',
  },
  tache: {
    fontSize: 18,
    color: '#333',
    marginBottom: 10,
  },
  fait: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  btnImg: {
    marginTop: 10,
    padding: 8,
    backgroundColor: '#3b5998',
    borderRadius: 8,
  },
  btnImgTxt: {
    color: 'white',
    textAlign: 'center',
  },
  img: {
    width: 100,
    height: 100,
    marginTop: 10,
    borderRadius: 8,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    flexWrap: 'wrap',
  },
  btn: {
    backgroundColor: '#E91E63',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginBottom: 5,
    flex: 1,
    marginHorizontal: 2,
  },
  btnTxt: {
    color: 'white',
    textAlign: 'center',
    fontSize: 12,
  },
  btnDelete: {
    backgroundColor: '#921832ff',
  },
  btnDeleteTxt: {
    color: 'white',
    textAlign: 'center',
    fontSize: 12,
  },
  inputEdit: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    marginBottom: 10,
    fontSize: 16,
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
  },
});

