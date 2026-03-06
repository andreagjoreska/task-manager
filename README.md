# Task Manager - Gestionnaire de Tâches

## 🇬🇧 English

### Overview
A **task management mobile application** built with React Native (Expo), developed as a pair project at the University of Caen Normandy. The app communicates with a backend via a **GraphQL API** and supports full user authentication, CRUD operations on task lists and tasks, image attachments, and PDF export.

**Group:** Mila Bucevska, Andrea Gjoreska

### Project Structure
```
src/
├── screens/
│   ├── LoginScreen.js          # Login with client-side validation
│   ├── RegisterScreen.js       # Registration with password match check
│   ├── WelcomeScreen.js        # Home screen with username display
│   ├── TaskListScreen.js       # Task list management (create, edit, delete)
│   ├── TaskDetailScreen.js     # Task CRUD, progress bar, filters, bulk actions
│   └── LogoutScreen.js         # Logout and account deletion with confirmation modal
├── components/                 # Reusable UI components
├── graphql/                    # GraphQL queries and mutations
└── utils/                      # AsyncStorage helpers, PDF export logic
```

### Technologies Used
- **React Native** - Cross-platform mobile framework
- **Expo** - Development toolchain (Expo Image Picker, AsyncStorage)
- **GraphQL** - Client-server API communication
- **Expo Image Picker** - Image selection from device gallery
- **AsyncStorage** - Local image persistence across sessions
- **@react-pdf/renderer** - PDF generation and export

### Features
- **Authentication** - Login and registration with client-side password validation; each user has their own private space
- **Task list management** - Create, rename (pencil icon), and delete (bin icon) task lists
- **Task management** - Full CRUD on tasks within each list: add, edit, delete, and toggle done/not done
- **Progress bar** - Real-time completion percentage counter that updates on every checkbox toggle
- **Display filters** - Filter tasks by state: All, Completed, In Progress
- **Bulk actions** - Check all / Uncheck all tasks in one click
- **Image attachments** - Attach an image from the gallery to any task via Expo Image Picker; persisted locally with AsyncStorage
- **PDF export** - Export all lists and their tasks as a printable PDF document using `@react-pdf/renderer`
- **Account deletion** - Confirmation modal with irreversibility warning before deleting the account

### How to Run
```bash
# Install dependencies
npm install

# Start with Expo
npx expo start
```

### Authors
Pair project - L3, University of Caen Normandy, December 2025  
Course: *Développement d'Application en React*

---

## 🇫🇷 Français

### Présentation
Une **application mobile de gestion de tâches** développée en React Native (Expo), réalisée en binôme à l'Université de Caen Normandie. L'application communique avec un serveur via une **API GraphQL** et prend en charge l'authentification complète, les opérations CRUD sur les listes et les tâches, l'ajout d'images et l'export PDF.

**Groupe :** Mila Bucevska, Andrea Gjoreska

### Structure du projet
```
src/
├── screens/
│   ├── LoginScreen.js          # Connexion avec validation côté client
│   ├── RegisterScreen.js       # Inscription avec vérification des mots de passe
│   ├── WelcomeScreen.js        # Écran d'accueil avec nom d'utilisateur
│   ├── TaskListScreen.js       # Gestion des listes (créer, modifier, supprimer)
│   ├── TaskDetailScreen.js     # CRUD tâches, barre de progression, filtres, actions groupées
│   └── LogoutScreen.js         # Déconnexion et suppression de compte avec modal de confirmation
├── components/                 # Composants UI réutilisables
├── graphql/                    # Requêtes et mutations GraphQL
└── utils/                      # Helpers AsyncStorage, logique d'export PDF
```

### Technologies utilisées
- **React Native** - Framework mobile multiplateforme
- **Expo** - Outillage de développement (Expo Image Picker, AsyncStorage)
- **GraphQL** - Communication client-serveur via API
- **Expo Image Picker** - Sélection d'images depuis la galerie du téléphone
- **AsyncStorage** - Persistance locale des images entre les sessions
- **@react-pdf/renderer** - Génération et export de documents PDF

### Fonctionnalités
- **Authentification** - Connexion et inscription avec validation côté client (vérification de correspondance des mots de passe) ; chaque utilisateur dispose de son propre espace
- **Gestion des listes** - Créer, renommer (icône crayon) et supprimer (icône corbeille) des listes de tâches
- **Gestion des tâches** - CRUD complet sur les tâches de chaque liste : ajouter, modifier, supprimer et marquer comme fait/non fait
- **Barre de progression** - Compteur de complétion en temps réel mis à jour à chaque coche/décoche
- **Filtres d'affichage** - Filtrer les tâches par état : Toutes, Terminées, En cours
- **Actions groupées** - Tout cocher / Tout décocher en un seul clic
- **Ajout d'images** - Attacher une image de la galerie à une tâche via Expo Image Picker ; persistée localement avec AsyncStorage
- **Export PDF** - Exporter toutes les listes et leurs tâches en document PDF imprimable via `@react-pdf/renderer`
- **Suppression de compte** - Modal de confirmation avec avertissement d'irréversibilité avant suppression

### Exécution
```bash
# Installer les dépendances
npm install

# Démarrer avec Expo
npx expo start
```

### Auteurs
Projet en binôme - L3, Université de Caen Normandie, décembre 2025  
UE : *Développement d'Application en React* 
