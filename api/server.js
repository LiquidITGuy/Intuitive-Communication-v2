const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir les images statiques
app.use('/img', express.static(path.join(__dirname, 'images')));

// Route pour l'aperçu des images
app.get('/preview', (req, res) => {
    res.sendFile(path.join(__dirname, 'preview-images.html'));
});

// Stockage en mémoire pour les sessions (à remplacer par une vraie DB en production)
const sessions = new Map();
const users = new Map();

// Données de pictogrammes (structure simplifiée pour le développement)
const pictogramData = require('./data/pictograms.json');
const { log } = require('console');

// Routes d'authentification

// GET /log.php - Initialise une session
app.get('/log.php', (req, res) => {
    const sessionId = uuidv4();
    sessions.set(sessionId, {
        id: sessionId,
        createdAt: new Date(),
        authenticated: false
    });
    
    console.log(`Nouvelle session créée: ${sessionId}`);
    res.send(sessionId);
});

// GET /log2.php - Crée un utilisateur/session utilisateur
app.get('/log2.php', (req, res) => {
    const userId = uuidv4();
    users.set(userId, {
        id: userId,
        createdAt: new Date(),
        preferences: {
            language: 'fr',
            voiceType: 'female'
        }
    });
    
    console.log(`Nouvel utilisateur créé: ${userId}`);
    res.send(userId);
});

// GET /light.php - Endpoint principal pour récupérer les pictogrammes
app.get('/light.php', (req, res) => {
    const { PHPSESSID, sid, cat = '0', motPrec = '', pers = '' } = req.query;
    console.log('cat>>>>',cat);
    // Logs de débogage
    console.log(`Requête pictogrammes - cat: ${cat}, motPrec: ${motPrec}, pers: ${pers}`);
    console.log(`Session ID: ${PHPSESSID}, User ID: ${sid}`);
    console.log(`Sessions disponibles: ${sessions.size}, Users disponibles: ${users.size}`);
    
    // Vérification plus permissive pour le développement
    if (PHPSESSID && !sessions.has(PHPSESSID)) {
        console.log(`⚠️  Session ${PHPSESSID} non trouvée, création automatique`);
        sessions.set(PHPSESSID, {
            id: PHPSESSID,
            createdAt: new Date(),
            authenticated: false
        });
    }
    
    if (sid && !users.has(sid)) {
        console.log(`⚠️  Utilisateur ${sid} non trouvé, création automatique`);
        users.set(sid, {
            id: sid,
            createdAt: new Date(),
            preferences: {
                language: 'fr',
                voiceType: 'female'
            }
        });
    }
    
    // Récupérer les pictogrammes pour la catégorie demandée
    categoriesIds = cat.split(',')
    let pictograms = [];
    for (const categoryId of categoriesIds) {
        pictograms.push(...getPictogramsForCategory(categoryId.trim(), motPrec, pers));
    }
    
    // Construire la réponse JSON
    const jsonResponse = {
        category: cat,
        pictograms: pictograms.map(pictogram => ({
            id: pictogram.id,
            name: pictogram.name,
            text: pictogram.text,
            image: `${req.protocol}://${req.get('host')}/img/${pictogram.image}.svg`,
            suites: pictogram.suites || ['0']
        }))
    };
    
    res.json(jsonResponse);
});

// GET /info.php - Informations sur l'application
app.get('/info.php', (req, res) => {
    const { p } = req.query;
    
    switch(p) {
        case 'clientVersion':
            res.send('1.0.0');
            break;
        case 'serverVersion':
            res.send('1.0.0');
            break;
        case 'serverList':
            res.json(['http://192.168.1.73:3000']);
            break;
        default:
            res.send('API IC Interface v1.0.0');
    }
});

// Fonctions utilitaires

function getPictogramsForCategory(categoryId, previousWord, person) {
    // Logique simplifiée pour retourner des pictogrammes basés sur la catégorie
    const category = pictogramData.categories[categoryId] || pictogramData.categories['0'];
    
    // Filtrer les pictogrammes selon le contexte
    let pictograms = category.pictograms || [];
    
    // Appliquer les conjugaisons selon la personne sélectionnée
    if (person && person !== '') {
        pictograms = pictograms.map(pictogram => {
            // Si le pictogramme a des conjugaisons et qu'une personne est spécifiée
            if (pictogram.conjugations && pictogram.conjugations[person]) {
                return {
                    ...pictogram,
                    text: pictogram.conjugations[person],
                    name: getPersonPrefix(person) + ' ' + pictogram.name.toLowerCase()
                };
            }
            return pictogram;
        });
        console.log(`Conjugaison appliquée pour la personne ${person}`);
    }
    
    // Si on a un mot précédent, on peut filtrer les suggestions
    if (previousWord && previousWord !== '') {
        // Logique de filtrage contextuel (à implémenter selon les besoins)
        console.log(`Filtrage contextuel pour: ${previousWord}`);
    }
    
    return pictograms;
}

// Fonction utilitaire pour obtenir le préfixe de personne
function getPersonPrefix(person) {
    const personPrefixes = {
        '1': 'Je',
        '2': 'Tu', 
        '3': 'Il/Elle',
        '4': 'Nous',
        '5': 'Vous',
        '6': 'Ils/Elles'
    };
    return personPrefixes[person] || '';
}


// Gestion des erreurs
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Erreur serveur');
});

// Route 404
app.use((req, res) => {
    res.status(404).send('Endpoint non trouvé');
});

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Serveur IC Interface API démarré sur le port ${PORT}`);
    console.log(`URL de base: http://192.168.1.73:${PORT}`);
});

module.exports = app;
