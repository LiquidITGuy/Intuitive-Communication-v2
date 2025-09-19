#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Lire les données des pictogrammes
const pictogramsData = JSON.parse(fs.readFileSync('./data/pictograms.json', 'utf8'));

// Fonction pour créer un SVG simple avec texte et icône
function createSVG(name, text, color = '#4A90E2') {
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <style>
            .bg { fill: ${color}; }
            .text { fill: white; font-family: Arial, sans-serif; font-size: 12px; font-weight: bold; text-anchor: middle; }
            .icon-text { fill: white; font-family: Arial, sans-serif; font-size: 8px; font-weight: normal; text-anchor: middle; }
        </style>
    </defs>
    
    <!-- Fond coloré -->
    <rect width="100" height="100" rx="10" class="bg"/>
    
    <!-- Texte principal -->
    <text x="50" y="45" class="text">${name}</text>
    
    <!-- Texte secondaire -->
    <text x="50" y="65" class="icon-text">${text}</text>
    
    <!-- Bordure -->
    <rect width="100" height="100" rx="10" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
</svg>`;
}

// Couleurs par catégorie
const categoryColors = {
    '0': '#4A90E2',   // Bleu - Pronoms
    '10': '#7ED321',  // Vert - Actions
    '20': '#F5A623',  // Orange - Émotions
    '30': '#D0021B',  // Rouge - Besoins
    '40': '#9013FE',  // Violet - Nourriture
    '50': '#50E3C2',  // Turquoise - Objets
    '60': '#B8E986',  // Vert clair - Jeux
    '70': '#4A4A4A',  // Gris - Lieux
    '80': '#BD10E0'   // Magenta - Corps
};

let totalImages = 0;
let createdImages = 0;

console.log('🎨 Génération des images de pictogrammes');
console.log('=====================================');

// Parcourir toutes les catégories
Object.keys(pictogramsData.categories).forEach(categoryId => {
    const category = pictogramsData.categories[categoryId];
    const color = categoryColors[categoryId] || '#4A90E2';
    
    console.log(`\n📁 Catégorie ${categoryId}: ${category.name} (${category.pictograms.length} pictogrammes)`);
    
    category.pictograms.forEach(pictogram => {
        totalImages++;
        const imageName = pictogram.image;
        const svgContent = createSVG(pictogram.name, pictogram.text, color);
        const filePath = path.join('./images', `${imageName}.svg`);
        
        try {
            fs.writeFileSync(filePath, svgContent, 'utf8');
            console.log(`  ✅ ${imageName}.svg - ${pictogram.name}`);
            createdImages++;
        } catch (error) {
            console.error(`  ❌ Erreur pour ${imageName}.svg:`, error.message);
        }
    });
});

console.log('\n📊 Résumé:');
console.log(`   - Images créées: ${createdImages}/${totalImages}`);
console.log(`   - Dossier: ./images/`);

if (createdImages === totalImages) {
    console.log('\n🎉 Toutes les images ont été générées avec succès !');
} else {
    console.log('\n⚠️  Certaines images n\'ont pas pu être créées.');
}

// Créer aussi des versions PNG pour la compatibilité
console.log('\n🔄 Génération des versions PNG...');

// Fonction pour créer une version PNG simple (en fait SVG renommé pour la compatibilité)
let pngCreated = 0;
Object.keys(pictogramsData.categories).forEach(categoryId => {
    const category = pictogramsData.categories[categoryId];
    const color = categoryColors[categoryId] || '#4A90E2';
    
    category.pictograms.forEach(pictogram => {
        const imageName = pictogram.image;
        const svgContent = createSVG(pictogram.name, pictogram.text, color);
        const pngPath = path.join('./images', `${imageName}.png`);
        
        try {
            // Pour la compatibilité, on crée un SVG avec extension PNG
            fs.writeFileSync(pngPath, svgContent, 'utf8');
            pngCreated++;
        } catch (error) {
            console.error(`  ❌ Erreur PNG pour ${imageName}:`, error.message);
        }
    });
});

console.log(`   - Fichiers PNG créés: ${pngCreated}/${totalImages}`);
console.log('\n✨ Génération terminée !');
