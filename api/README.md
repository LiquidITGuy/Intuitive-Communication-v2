# IC Interface API

API backend pour l'application IC Interface - Communication par pictogrammes.

## Description

Cette API remplace la dépendance au serveur distant `http://intuitivecommunication.fr/ic-server/` et fournit tous les endpoints nécessaires pour le fonctionnement de l'application frontend.

## Installation

```bash
cd api
npm install
```

## Démarrage

### Mode développement
```bash
npm run dev
```

### Mode production
```bash
npm start
```

L'API sera accessible sur `http://localhost:3000`

## Endpoints

### Authentification

- **GET /log.php** - Initialise une nouvelle session
  - Retourne: ID de session (UUID)

- **GET /log2.php** - Crée un nouvel utilisateur
  - Retourne: ID utilisateur (UUID)

### Pictogrammes

- **GET /light.php** - Récupère les pictogrammes pour une catégorie
  - Paramètres:
    - `PHPSESSID`: ID de session
    - `sid`: ID utilisateur
    - `cat`: ID de catégorie (défaut: "0")
    - `motPrec`: Mot précédent pour le contexte
    - `pers`: Personnage/personne sélectionnée
  - Retourne: JSON avec la liste des pictogrammes
  - Format de réponse:
    ```json
    {
      "category": "0",
      "pictograms": [
        {
          "id": "1",
          "name": "Je",
          "text": "Je",
          "image": "http://localhost:3000/img/je.png",
          "suites": ["10", "20", "30"]
        }
      ]
    }
    ```

### Informations

- **GET /info.php** - Informations sur l'application
  - Paramètres:
    - `p=clientVersion`: Version du client
    - `p=serverVersion`: Version du serveur
    - `p=serverList`: Liste des serveurs disponibles

### Images

- **GET /img/{nom_image}.png** - Sert les images des pictogrammes

## Structure des données

Les pictogrammes sont organisés en catégories dans le fichier `data/pictograms.json`:

- **Catégorie 0**: Accueil (pronoms)
- **Catégorie 10**: Actions (verbes)
- **Catégorie 20**: Émotions
- **Catégorie 30**: Besoins
- **Catégorie 40**: Nourriture
- **Catégorie 50**: Objets
- **Catégorie 60**: Jeux et Loisirs
- **Catégorie 70**: Lieux
- **Catégorie 80**: Corps

Chaque pictogramme contient:
- `id`: Identifiant unique
- `name`: Nom affiché
- `text`: Texte à prononcer
- `image`: Nom du fichier image
- `suites`: Catégories suivantes possibles

## Configuration du frontend

Pour utiliser cette API locale, modifiez dans `front/script.js` la variable `base`:

```javascript
// Remplacer
base = "http://intuitivecommunication.fr/ic-server/";

// Par
base = "http://localhost:3000/";
```

## Images des pictogrammes

Placez les fichiers PNG des pictogrammes dans le dossier `images/`. Les noms doivent correspondre aux valeurs `image` dans `pictograms.json`.

Vous pouvez utiliser les pictogrammes de [Sclera](http://sclera.be/fr/picto/copyright) sous licence CC BY NC.

## Développement

L'API utilise un stockage en mémoire pour les sessions et utilisateurs. En production, il faudrait utiliser une vraie base de données (PostgreSQL, MongoDB, etc.).

## Licence

LGPL-3.0 - Voir le fichier LICENSE dans le dossier parent.
