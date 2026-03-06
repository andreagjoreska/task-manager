import React, { useState, useEffect, useContext } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, Image, TextInput, StyleSheet } from 'react-native';
import { UsernameContext, TokenContext } from '../Context/Context';
import { createTodoList, getTodoLists, deleteTodoList, updateTodoList } from '../API/todoList';
import Input from '../components/UI/Input';
import { PDFDownloadLink, Document, Page, Text as PDFText, View as PDFView, StyleSheet as PDFStyleSheet } from '@react-pdf/renderer';

export default function TodoListsScreen({ navigation }) {
  const [username] = useContext(UsernameContext);
  const [token] = useContext(TokenContext);

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newTitle, setNewTitle] = useState('');

  useEffect(() => {
    if (data.length === 0) {
      setLoading(true);
      getTodoLists(username, token)
        .then(data => {
          setData(data);
          setLoading(false);
        })
        .catch(error => {
          setLoading(false);
          console.error(error);
        });
    }
  }, [username, token]);

  // Fonction pour creer une nouvelle Todo List
  const ajouterListe = (title) => {
    createTodoList(username, title, token)
      .then(newList => {
        setData(prevData => [...prevData, newList]);
      })
      .catch(error => {
        console.error(error);
      });
  };
  
  // Fonction pour supprimer une Todo List
  const supprimerListe = (id) => {
    deleteTodoList(id, token)
      .then(nodesDeleted => {
        if (nodesDeleted > 0) {
          setData(prevData => prevData.filter(item => item.id !== id));
        }
      })
      .catch(error => {
        console.error(error);
      });
  };
  
  // Fonction pour modifier une Todo List
  const modifierListe = (id, currentTitle) => {
    setEditingId(id);
    setNewTitle(currentTitle);
  };
  
  // Fonction pour sauvegarder les modifications d'une Todo List
  const sauvegarderModif = (id) => {
    if (newTitle.trim() === '') {
      alert("Le titre ne peut pas être vide");
      return;
    }

    updateTodoList(id, newTitle, token)
      .then(updatedList => {
        setData(prevData => prevData.map(item => item.id === id ? updatedList : item));
        setEditingId(null);
        setNewTitle('');
      })
      .catch(error => {
        console.error(error);
        alert('Erreur lors de la mise à jour de la liste');
      });
  };

  // Creation d'un document PDF
  const DocumentPDF = () => (
    <Document>
      <Page style={pdfStyles.page}>
        <PDFText style={pdfStyles.title}>Listes de tâches</PDFText>
        {data.map(todoList => (
          <PDFView key={todoList.id} style={pdfStyles.todoContainer}>
            <PDFText style={pdfStyles.todoTitle}>{todoList.title}</PDFText>
            {todoList.tasks?.length > 0 && (
              <PDFView>
                {todoList.tasks.map((task, index) => (
                  <PDFText key={index} style={pdfStyles.task}>
                    - {task.name}
                  </PDFText>
                ))}
              </PDFView>
            )}
          </PDFView>
        ))}
      </Page>
    </Document>
  );

  const pdfStyles = PDFStyleSheet.create({
    page: {
      padding: 20,
    },
    title: {
      fontSize: 18,
      textAlign: 'center',
      marginBottom: 20,
    },
    todoContainer: {
      marginBottom: 20,
    },
    todoTitle: {
      fontSize: 16,
      marginBottom: 5,
    },
    task: {
      fontSize: 12,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.inputZone}>
        <Input onSubmit={ajouterListe} />
      </View>
      
      {loading ? (
        <View style={styles.loadingZone}>
          <ActivityIndicator size="large" color="#E91E63" />
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              {editingId === item.id ? (
                <View>
                  <TextInput
                    value={newTitle}
                    onChangeText={setNewTitle}
                    style={styles.inputModif}
                  />
                  <TouchableOpacity 
                    style={styles.btnSave} 
                    onPress={() => sauvegarderModif(item.id)}
                  >
                    <Text style={styles.btnSaveTxt}>Enregistrer</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <>
                  <View style={styles.ligne}>
                    <Text style={styles.titre}>{item.title}</Text>
                    
                    <View style={styles.icones}>
                      <TouchableOpacity 
                        style={styles.icone}
                        onPress={() => modifierListe(item.id, item.title)}
                      >
                        <Image
                          source={require('../assets/pen.png')}
                          style={styles.img}
                        />
                      </TouchableOpacity>

                      <TouchableOpacity 
                        style={styles.icone}
                        onPress={() => supprimerListe(item.id)}
                      >
                        <Image
                          source={require('../assets/trash.png')}
                          style={styles.img}
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                  
                  <TouchableOpacity 
                    style={styles.btnDetails}
                    onPress={() => navigation.navigate('Details', { id: item.id })}
                  >
                    <Text style={styles.btnDetailsTxt}>Voir les détails</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          )}
          contentContainerStyle={styles.liste}
        />
      )}

      <View style={styles.pdfZone}>
        <PDFDownloadLink document={<DocumentPDF />} fileName="TodoLists.pdf">
          {({ loading }) => (
            <TouchableOpacity 
              style={[styles.btnPDF, loading && styles.btnPDFDisabled]}
              disabled={loading}
            >
              <Text style={styles.btnPDFTxt}>
                {loading ? 'Génération en cours...' : 'Exporter au format PDF'}
              </Text>
            </TouchableOpacity>
          )}
        </PDFDownloadLink>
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
  inputZone: {
    marginBottom: 16,
  },
  loadingZone: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  liste: {
    paddingBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    maxWidth: 600,
    alignSelf: 'center',
    width: '95%',
  },
  ligne: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  titre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#C2185B',
    flex: 1,
  },
  icones: {
    flexDirection: 'row',
  },
  icone: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFE5F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  img: {
    width: 18,
    height: 18,
  },
  btnDetails: {
    backgroundColor: '#E91E63',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnDetailsTxt: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  inputModif: {
    borderWidth: 1,
    borderColor: '#E91E63',
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
    borderRadius: 8,
    backgroundColor: '#FFF',
  },
  btnSave: {
    backgroundColor: '#E91E63',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnSaveTxt: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  pdfZone: {
    marginTop: 16,
    maxWidth: 600,
    alignSelf: 'center',
    width: '95%'
  },
  btnPDF: {
    backgroundColor: '#E91E63',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4
  },
  btnPDFDisabled: {
    backgroundColor: '#F8BBD0',
  },
  btnPDFTxt: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

