/**
 * Implémentation minimaliste de TextToSpeech utilisant l'API native speechSynthesis
 */

var TextToSpeech = function () {
    var self = this;
    
    // Variables de configuration
    self.defaultVoice = null;
    self.defaultLang = 'fr-FR';
    
    // Initialisation - sélectionner une voix française
    self.init = function() {
        var voices = speechSynthesis.getVoices();
        for (var i = 0; i < voices.length; i++) {
            var voice = voices[i];
            if (voice.lang.startsWith('fr') || voice.name.toLowerCase().includes('french')) {
                self.defaultVoice = voice;
                break;
            }
        }
    };
    
    // Fonction principale de synthèse vocale
    self.speak = function(text) {
        if (!text || text.trim() === '') return;
        
        // Arrêter toute synthèse en cours
        speechSynthesis.cancel();
        
        // Créer l'utterance
        var msg = new SpeechSynthesisUtterance();
        msg.text = text;
        msg.lang = self.defaultLang;
        
        // Utiliser la voix française si disponible
        if (self.defaultVoice) {
            msg.voice = self.defaultVoice;
        }
        
        // Lancer la synthèse vocale
        speechSynthesis.speak(msg);
    };
    
    // Initialisation automatique
    if (speechSynthesis.getVoices().length === 0) {
        speechSynthesis.addEventListener('voiceschanged', self.init);
    } else {
        self.init();
    }
};

// Créer l'instance globale
var textToSpeech = new TextToSpeech();

// Maintenir la compatibilité avec l'ancien nom
var responsiveVoice = textToSpeech;