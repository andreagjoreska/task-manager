import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { TokenContext, UsernameContext } from '../Context/Context';
import { deleteUser } from '../API/delete';

export default function SignOutScreen() {
  const [, setToken] = useContext(TokenContext);
  const [, setUsername] = useContext(UsernameContext);
  const [token] = useContext(TokenContext);
  const [username] = useContext(UsernameContext);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);


  // Fonction de deconnexion
  const deconnexion = () => {
    setToken(null);
    setUsername(null);
    setError(null);
  };
  
  // Fonction de supprimer le compte
  const supprimerCompte = () => {
    setShowModal(false);
    setError(null);
    if (!token || !username) {
      setError("Erreur : L'utilisateur n'est pas connecté.");
      return;
    }
    
    const userId = username;
    const authToken = token;

    deleteUser(userId, authToken)
      .then(deletedCount => {
        if (deletedCount > 0) {
          deconnexion();
        } else {
          setError('Erreur : Une erreur est survenue lors de la suppression de votre compte.');
        }
      })
      .catch(err => {
        setError('Échec de la suppression du compte : ' + err.message);
      });
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.titre}>Gérer votre compte</Text>

        {error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorTxt}>{error}</Text>
          </View>
        )}

        <TouchableOpacity style={styles.btnDeconnexion} onPress={deconnexion}>
          <Text style={styles.btnDeconnexionTxt}>Se déconnecter</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnSupprimer} onPress={() => setShowModal(true)}>
          <Text style={styles.btnSupprimerTxt}>Supprimer le compte</Text>
        </TouchableOpacity>

        <Text style={styles.avertissement}>
          La suppression de votre compte supprimera définitivement toutes vos données
        </Text>
      </View>

      <Modal
        transparent={true}
        visible={showModal}
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitre}>Supprimer le compte ?</Text>
            <Text style={styles.modalTxt}>
              Cette action est irréversible, êtes-vous sûr de vouloir supprimer votre compte ? 
            </Text>
            
            <View style={styles.modalBtns}>
              <TouchableOpacity 
                style={styles.btnAnnuler} 
                onPress={() => setShowModal(false)}
              >
                <Text style={styles.btnAnnulerTxt}>Annuler</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.btnConfirmer} 
                onPress={supprimerCompte}
              >
                <Text style={styles.btnConfirmerTxt}>Supprimer</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    justifyContent: 'center',
    alignItems: 'stretch',
    maxWidth: 400,
    width: '100%',
    alignSelf: 'center',
  },
  titre: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#E91E63',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorBox: {
    backgroundColor: '#FFEBEE',
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  errorTxt: {
    color: '#C62828',
    fontSize: 14,
  },
  btnDeconnexion: {
    backgroundColor: '#E91E63',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  btnDeconnexionTxt: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  btnSupprimer: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#F44336',
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  btnSupprimerTxt: {
    color: '#F44336',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  avertissement: {
    fontSize: 12,
    color: '#AD1457',
    textAlign: 'center',
    fontStyle: 'italic',
    marginTop: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    width: '80%',
    maxWidth: 400,
  },
  modalTitre: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F44336',
    marginBottom: 16,
    textAlign: 'center',
  },
  modalTxt: {
    fontSize: 16,
    color: '#333',
    marginBottom: 24,
    textAlign: 'center',
    lineHeight: 22,
  },
  modalBtns: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  btnAnnuler: {
    flex: 1,
    backgroundColor: '#E0E0E0',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginRight: 8,
  },
  btnAnnulerTxt: {
    color: '#333',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  btnConfirmer: {
    flex: 1,
    backgroundColor: '#F44336',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginLeft: 8,
  },
  btnConfirmerTxt: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

