# Tontine Plus - Application Angular 14

Application web complète pour la gestion de tontines et marketplace, intégrée avec un backend Spring Boot.

## 🎨 Design

L'application utilise un design moderne et intuitif avec les couleurs suivantes :
- **Couleur primaire** : #006667 (Teal foncé)
- **Couleur secondaire** : #00CBCD (Teal clair)
- **Fond clair** : #f2f6f9
- **Texte foncé** : #2d3748
- **Texte gris** : #718096

## 🚀 Fonctionnalités

### Gestion des Tontines
- ✅ Création de tontines (classiques et produits)
- ✅ Liste des tontines publiques et privées
- ✅ Détails d'une tontine avec participants et tours
- ✅ Participation à une tontine
- ✅ Enregistrement de contributions
- ✅ Planification et exécution de tours
- ✅ Génération de rapports

### Marketplace
- ✅ Catalogue de produits
- ✅ Création et gestion de produits
- ✅ Recherche et filtrage par catégorie
- ✅ Système d'avis et de notes
- ✅ Tontines produits associées

### Commandes
- ✅ Création de commandes
- ✅ Gestion des commandes (acheteur/vendeur)
- ✅ Paiement en plusieurs fois (échéancier)
- ✅ Paiement par tontine
- ✅ Suivi des statuts de commande

### Notifications
- ✅ Affichage des notifications
- ✅ Marquage comme lu/non lu
- ✅ Compteur de notifications non lues

## 📁 Structure du projet

```
src/
├── app/
│   ├── components/          # Composants Angular
│   │   ├── layout/         # Layout principal
│   │   ├── navbar/         # Barre de navigation
│   │   ├── dashboard/      # Page d'accueil
│   │   ├── tontine/        # Composants tontine
│   │   ├── produit/        # Composants produit
│   │   ├── commande/       # Composants commande
│   │   └── notification/   # Composants notification
│   ├── models/             # Interfaces TypeScript (DTOs)
│   ├── services/           # Services HTTP
│   ├── app.module.ts       # Module principal
│   └── app-routing.module.ts # Configuration du routing
├── assets/                 # Ressources statiques
├── environments/           # Configuration des environnements
└── styles.scss            # Styles globaux
```

## 🔧 Configuration

### Variables d'environnement

Modifiez `src/environments/environment.ts` pour configurer l'URL de l'API :

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/tontine/api'
};
```

### Backend

Assurez-vous que le backend Spring Boot est démarré et accessible à l'URL configurée.

## 🛠️ Installation et démarrage

1. Installer les dépendances :
```bash
npm install
```

2. Démarrer le serveur de développement :
```bash
npm start
```

3. Ouvrir l'application dans le navigateur :
```
http://localhost:4200
```

## 📡 API Endpoints utilisés

### Tontines
- `GET /api/tontines` - Liste des tontines
- `POST /api/tontines` - Créer une tontine
- `GET /api/tontines/{id}` - Détails d'une tontine
- `POST /api/tontines/{id}/participer` - Participer à une tontine
- `POST /api/tontines/{id}/contributions` - Enregistrer une contribution
- `GET /api/tontines/{id}/rapport` - Générer un rapport

### Produits
- `GET /api/produits` - Liste des produits
- `POST /api/produits` - Créer un produit
- `GET /api/produits/{id}` - Détails d'un produit
- `GET /api/produits/search` - Rechercher des produits

### Commandes
- `GET /api/commandes` - Liste des commandes
- `POST /api/commandes` - Créer une commande
- `GET /api/commandes/{id}` - Détails d'une commande
- `PUT /api/commandes/{id}/statut` - Changer le statut

## 🎯 Prochaines étapes

- [ ] Ajouter un système d'authentification
- [ ] Implémenter la gestion des utilisateurs
- [ ] Ajouter des graphiques pour les rapports
- [ ] Améliorer la gestion des images de produits
- [ ] Ajouter des tests unitaires et d'intégration
- [ ] Optimiser les performances
- [ ] Ajouter le support multilingue

## 📝 Notes

- L'ID utilisateur actuel est hardcodé à `1` dans les composants. Il faudra intégrer un service d'authentification.
- Les images de produits ne sont pas encore gérées visuellement (affichage d'icônes par défaut).
- Certaines fonctionnalités avancées peuvent nécessiter des ajustements selon les besoins spécifiques.

## 👨‍💻 Développement

Ce projet a été créé avec Angular CLI version 14.2.0.

Pour générer un nouveau composant :
```bash
ng generate component nom-du-composant
```

Pour plus d'informations sur Angular CLI, consultez [Angular CLI Documentation](https://angular.io/cli).
