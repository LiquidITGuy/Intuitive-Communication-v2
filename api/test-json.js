#!/usr/bin/env node

const http = require('http');

console.log('🧪 Test de l\'API JSON');
console.log('===================');

// Test 1: Créer une session
console.log('\n1. Test création de session...');
http.get('http://localhost:3000/log.php', (res) => {
    let sessionId = '';
    res.on('data', chunk => sessionId += chunk);
    res.on('end', () => {
        console.log('✅ Session créée:', sessionId);
        
        // Test 2: Créer un utilisateur
        console.log('\n2. Test création d\'utilisateur...');
        http.get('http://localhost:3000/log2.php', (res) => {
            let userId = '';
            res.on('data', chunk => userId += chunk);
            res.on('end', () => {
                console.log('✅ Utilisateur créé:', userId);
                
                // Test 3: Récupérer des pictogrammes
                console.log('\n3. Test récupération pictogrammes...');
                const url = `http://localhost:3000/light.php?PHPSESSID=${sessionId}&sid=${userId}&cat=0`;
                http.get(url, (res) => {
                    let jsonData = '';
                    res.on('data', chunk => jsonData += chunk);
                    res.on('end', () => {
                        try {
                            const data = JSON.parse(jsonData);
                            console.log('✅ Pictogrammes reçus (JSON):');
                            console.log(`   - Catégorie: ${data.category}`);
                            console.log(`   - Nombre de pictogrammes: ${data.pictograms.length}`);
                            
                            if (data.pictograms.length > 0) {
                                console.log('   - Premier pictogramme:');
                                const first = data.pictograms[0];
                                console.log(`     * ID: ${first.id}`);
                                console.log(`     * Nom: ${first.name}`);
                                console.log(`     * Texte: ${first.text}`);
                                console.log(`     * Image: ${first.image}`);
                                console.log(`     * Suites: ${first.suites.join(', ')}`);
                            }
                            
                            console.log('\n🎉 Tous les tests sont passés !');
                            console.log('L\'API JSON fonctionne correctement.');
                            
                        } catch (e) {
                            console.error('❌ Erreur parsing JSON:', e.message);
                            console.log('Réponse brute:', jsonData);
                        }
                    });
                }).on('error', err => {
                    console.error('❌ Erreur requête pictogrammes:', err.message);
                });
            });
        }).on('error', err => {
            console.error('❌ Erreur création utilisateur:', err.message);
        });
    });
}).on('error', err => {
    console.error('❌ Erreur création session:', err.message);
    console.log('Assurez-vous que le serveur API est démarré (npm run dev dans le dossier api)');
});
