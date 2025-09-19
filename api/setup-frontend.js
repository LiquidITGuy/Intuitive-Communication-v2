#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Chemin vers le fichier script.js du frontend
const frontendScriptPath = path.join(__dirname, '..', 'front', 'script.js');

console.log('Configuration du frontend pour utiliser l\'API locale...');

try {
    // Lire le fichier script.js
    let scriptContent = fs.readFileSync(frontendScriptPath, 'utf8');
    
    // Remplacer l'URL du serveur distant par l'URL locale
    const originalBase = 'base = "http://intuitivecommunication.fr/ic-server/";';
    const localBase = 'base = "http://localhost:3000/";';
    
    if (scriptContent.includes(originalBase)) {
        scriptContent = scriptContent.replace(originalBase, localBase);
        console.log('✓ URL du serveur mise à jour vers localhost:3000');
    } else {
        console.log('⚠ URL du serveur déjà configurée ou non trouvée');
    }
    
    // Vérifier s'il y a une ligne commentée pour le serveur local
    const commentedLocalBase = '//base = "http://localhost/ic-server/"';
    if (scriptContent.includes(commentedLocalBase)) {
        scriptContent = scriptContent.replace(commentedLocalBase, '//base = "http://localhost/ic-server/" // Ancien serveur local');
        console.log('✓ Ancien commentaire de serveur local mis à jour');
    }
    
    // Écrire le fichier modifié
    fs.writeFileSync(frontendScriptPath, scriptContent, 'utf8');
    
    console.log('✓ Configuration du frontend terminée');
    console.log('');
    console.log('Pour démarrer l\'application:');
    console.log('1. cd api && npm install && npm run dev');
    console.log('2. Ouvrir front/index.html dans un navigateur');
    
} catch (error) {
    console.error('Erreur lors de la configuration:', error.message);
    process.exit(1);
}
