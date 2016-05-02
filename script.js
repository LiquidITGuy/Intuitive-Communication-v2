/*jslint browser:true */
/*jslint plusplus: true */
/*global document: false */
/*global window: false */
/*global ActiveXObject: false */
/*global xhr: true */
/*global divPicto: true */
/*global base: true */
/*global sid: true */
/*global sessionid: true */
/*global posX: true */
/*global posY: true */
/*global version: true */
/*global lastVersion: true */
/*global serverVersion: true */

var xhr, divPhrase, divPicto, a, base, sid, sessionid, posX, posY, version, lastVersion, serverVersion;

function initializeVariable() {
   "use strict";
   base = "http://intuitivecommunication.fr/ic-server/";
   version = '0.9';
   // To use a local or a specific api's server, change thoses lines
   //base = "http://localhost/ic-server/"	
   xhr = new XMLHttpRequest();
   divPhrase = "phrase";
   divPicto = "picto";
}

//@brief Initialise l'authentification de l'utilisateur
function loginFunction() {
   "use strict";
   xhr.onreadystatechange = function () { actualisationAutomatique(this); };
   xhr.open('GET', base + 'light.php?PHPSESSID=' + sessionid + '&sid=' + sid, true);
   xhr.send(null);
}

function setPosition(position) {
   "use strict";
   posX = position.coords.latitude;
   posY = position.coords.longitude;
}
function initializePosition() {
   "use strict";
   //navigator.geolocation.getCurrentPosition(setPosition);
   //commented for this version (unused)
}

function isUserLogged() {
   "use strict";
   return ((localStorage.sid !== null && localStorage.sid !== undefined));
}

function isImageNewInDiv(altContent, divName) {
   "use strict";
   var childrenOfDiv, nbElements, i;
   childrenOfDiv = document.getElementById(divName).children;
   nbElements = childrenOfDiv.length;
   for (i = 0; i < nbElements; i++) {
      if (altContent === childrenOfDiv[i].alt) {
         return false;
      }
   }
   return true;
}

function createSimpleImage(src, alt, onClickFunction) {
   "use strict";
   var image = document.createElement('img');
   image.src = src;
   image.alt = alt;
   image.onclick = onClickFunction;
   return image;
}

function createCanvaForFreeTypedText(text) {
   "use strict";
   var canvas, ctx, image;
   canvas = document.createElement("canvas");
   canvas.height = 100;
   canvas.width = 100;
   ctx = canvas.getContext('2d');
   ctx.fillStyle = '#f90';
   ctx.fillRect(0, 0, canvas.width, canvas.height);
   ctx.fillStyle = '#fff';
   ctx.font = '14px sans-serif';
   ctx.fillText(text, 10, canvas.height / 2);
   return canvas;
}

function createFreeTypedTextImage(text) {
   "use strict";
   var canva, image;
   image = document.createElement("img");
   canva = createCanvaForFreeTypedText(text);
   image.src = canva.toDataURL();
   image.onclick = retourMot;
   return image;
}

function addFreeTypedTextEntry(text) {
   "use strict";
   var image = createFreeTypedTextImage(text);
   document.getElementById("phrase").appendChild(image);
   image.dataset.ecrit = text;
}

function showFreeTypingArea() {
   "use strict";
   var text = prompt("Entrez la suite de votre phrase", "");
   if (text !== null && text !== "") {
      addFreeTypedTextEntry(" " + text);
   }
}

function addImageIntoDiv(image, divName, insertIfAlreadyIncludedInDestination) {
   "use strict";
   var hasToInsert, div, theDiv;
   hasToInsert = true;
   div = document.getElementById(divName);
   if (insertIfAlreadyIncludedInDestination) {
      hasToInsert = isImageNewInDiv(image.alt, divName);
   }
   if (hasToInsert) {
      if (divName !== "phrase") {
         theDiv = document.createElement("span");
         theDiv.appendChild(image);
         theDiv.className = "picto";
         image = theDiv;
      }
      div.appendChild(image);
   }
   return image;
}

function createFullImage(imageSrc, imageAlt, functionOnClic, containerDivName, insertIfAlreadyIncludedInDestination) {
   "use strict";
   var image, theDiv;
   image = createSimpleImage(imageSrc, imageAlt, functionOnClic);
   return addImageIntoDiv(image, containerDivName, insertIfAlreadyIncludedInDestination);
}

/*
function localisationOK(pos,mot, text) {
  var crd = pos.coords;
xhr.open('GET', base + 'light.php?cat=' + mot + '&PHPSESSID=' + sessionid + '&sid=' + sid + '&motPrec=' + text + '&pers=' + document.getElementById("phrase").children[0].dataset.id+ '&x=' + crd.latitude + '&y=' + crd.longitude + '&precision=' + crd.accuracy, true);
	xhr.send(null);
};

function localisationKO(options) {
    xhr.open('GET', base + 'light.php?cat=' + mot + '&PHPSESSID=' + sessionid + '&sid=' + sid + '&motPrec=' + text + '&pers=' + document.getElementById("phrase").children[0].dataset.id, true);
	xhr.send(null);
}
*/

function updateContent(nextCategories, lastWord) {
   "use strict";
	// cf : initialisation qui defini le xhr
/*    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(localisationOK, localisationKO);
    } else {
        //x.innerHTML = "Geolocation is not supported by this browser.";
*/
   xhr.open('GET', base + 'light.php?cat=' + nextCategories + '&PHPSESSID=' + sessionid + '&sid=' + sid + '&motPrec=' + lastWord + '&pers=' + document.getElementById("phrase").children[0].dataset.id, true);
	xhr.send(null);
    //}
}

/**
*@brief Action à la selection d'un pictogramme
*@param[in] : o : objet déclencheur de la séléction
**/
function selectionnePicto(o) {
   "use strict";
   addImageIntoDiv(o, divPhrase, false);
   o.onclick = function () { retourMot(); };
   childrenRemover(divPicto);
   updateContent(o.dataset.suite, o.dataset.id);
}

function initializeImages(tableau) {
   "use strict";
   var  existant, i, conteneur, image, fonction;
   fonction = function () { selectionnePicto(this); };
   image = createFullImage(tableau.image, tableau.id, fonction, divPicto, true);
   //hotfix a corriger
   image.dataset.ecrit = tableau.ecriture;
   image = image.firstChild;
   image.dataset.id = tableau.id;
   image.dataset.suite = tableau.suite;
   image.dataset.ecrit = tableau.ecriture;
}

function closePhrase() {
   "use strict";
   var html;
   document.getElementById("font").className = "cache";
}

function closeInfo() {
   "use strict";
   var html;
   document.getElementById("fontInformatif").className = "cache";
}

function affiche(phrase) {
   "use strict";
   var conteneur;
   conteneur = document.getElementById('popup');
   conteneur.innerHTML = phrase;
   conteneur = document.getElementById('font');
   conteneur.className = "visible";

}

function makeSuite(noMot, images, suites) {
   "use strict";
   var i;
   for (i = 0; i < suites.length; i++) {
      if (suites[i].attributes !== null) {
         images[noMot].suite += ", " + suites[i].firstChild.nodeValue;
      }
   }
}

//@brief Initialise le modèle à partir d'un xml chargé (node contenu)
function initializeModele(mots) {
   "use strict";
   var i, images, noMot, node, suites, baseTest;
   baseTest = "http://intuitivecommunication.fr/ic-server/";
	//Ne pas supprimer lien de test en local damien
   //baseTest = "http://localhost:81/ic-server/";
	
   images = [];
   noMot = 0;
   for (i = 0; i < mots.childNodes.length; i++) {
      node = mots.childNodes[i];
      if (node.nodeName !== "#text" && node.attributes !== null) {
         images[noMot] = [];
         images[noMot].id = node.getElementsByTagName('i')[0].firstChild.nodeValue;
         images[noMot].image = baseTest + "img/" + node.getElementsByTagName('im')[0].firstChild.nodeValue + ".png";
         images[noMot].nom = node.getElementsByTagName('n')[0].firstChild.nodeValue;
         images[noMot].ecriture = node.getElementsByTagName('e')[0].firstChild.nodeValue;
         images[noMot].suite = '0';

         suites = node.getElementsByTagName('s');
         makeSuite(noMot, images, suites);
         noMot++;
      }
   }
   return images;
}


function actualisationAutomatique(xhr) {
   "use strict";

   var XML, i, images, mots, conteneur;
   if (xhr.readyState === 4 && (xhr.status === 200 || xhr.status === 0)) {
      images = [];
      XML = xhr.responseXML;
      mots = XML.getElementsByTagName('c')[0];
      images = initializeModele(mots);
      for (i = 0; i < images.length; i++) {
         initializeImages(images[i]);
      }
   }
}

function notImplementedYet() {
   "use strict";
   window.alert("bientôt disponible");
}

//@brief retourne en arrière d'un mot
function retourMot() {
   "use strict";
   var contain, image, size;
   contain = document.getElementById(divPhrase);
   size = contain.children.length;
   if (size === 1) {
      initializePage();
   } else if (size > 1) {
      removeLastChild(contain);
      selectionnePicto(contain.lastChild); //HOT FIX
   }
}

function removeLastChild(div) {
	"use strict";
	if (div.childElementCount > 0) {
      div.removeChild(div.lastChild);
	}
}

//@TODO: programmer la fonction
//@brief retourne le texte saisi au clavier
function getAddedText() {
   "use strict";
   return "";
}

function getSentenceToRead() {
   "use strict";
   var sentence, i, nbElem, listO;
   sentence = "";
   listO = document.getElementById(divPhrase).children;
   nbElem = listO.length;
   for (i = 0; i < nbElem; i++) {
      sentence += listO[i].dataset.ecrit + " ";
   }
   sentence += getAddedText();
   return sentence;
}

function readSentence() {
   "use strict";
   var sentence;
   sentence = getSentenceToRead();
   if (sentence === "" || sentence === null) {
      return false;
   }
   responsiveVoice.speak(sentence);
   affiche(sentence);
}

function addEvent(obj, event, fct) {
   "use strict";
   if (obj.attachEvent) { // for IE
      obj.attachEvent("on" + event, fct);
   } else {
      obj.addEventListener(event, fct, true);
   }
}

function addEventForId(id, event, fct) {
   "use strict";
   var object;
   object = document.getElementById(id);
   addEvent(object, event, fct);
}

function childrenRemover(idDivName) {
   "use strict";
   var container, nbElem;
   nbElem = 0;
   container = document.getElementById(idDivName);
   while (container.firstChild) {
      container.removeChild(container.firstChild);
      nbElem++;
   }
   return nbElem;
}

function initializeSID() {
	"use strict";
   var xmlhttp2;
   xmlhttp2 = new XMLHttpRequest();

   xmlhttp2.onreadystatechange = function () {
      if (xmlhttp2.readyState === 4 && xmlhttp2.status === 200) {
         sessionid = xmlhttp2.responseText;
         localStorage.sessionid = sessionid;
         if (!isUserLogged()) {
            var xmlhttp;
            xmlhttp = new XMLHttpRequest();
            xmlhttp.onreadystatechange = function () {
               if (xmlhttp.readyState === 4 && xmlhttp.status === 200) {
                  localStorage.sid = xmlhttp.responseText;
                  loginFunction();
               }
            };
            xmlhttp.open('GET', base + 'log2.php', true);
            xmlhttp.send();
         } else {
            sid = localStorage.sid;
            loginFunction();
         }
      }
   };
   xmlhttp2.open('GET', base + 'log.php', true);
   xmlhttp2.send();
}
function infos() {
   "use strict";
   var conteneur;
   conteneur = document.getElementById('fontInformatif');
   conteneur.className = "visible";
}

function bindEvents() {
   "use strict";
   addEventForId("back", "click", retourMot);
   addEventForId("listenee", "click", readSentence);
   addEventForId("initialize", "click", initializePage);
   addEventForId("keyboard", "click", showFreeTypingArea);
   addEventForId("info", "click", infos);
   addEventForId("fontInformatif", "click", closeInfo);
   addEventForId("font", "click", closePhrase);
   addEventForId("popup", "click", closePhrase);
}


function checkUpdates() {
   "use strict";
   var xmlhttp2;
   xmlhttp2 = new XMLHttpRequest();

   xmlhttp2.onreadystatechange = function () {
      if (xmlhttp2.readyState === 4 && xmlhttp2.status === 200) {
         lastVersion = xmlhttp2.responseText;
         document.getElementById("lastVersion").innerHTML = lastVersion;
         document.getElementById("version").innerHTML = version;
      }
   };
   xmlhttp2.open('GET', base + 'info.php?p=clientVersion', true);
   //xmlhttp2.open('GET', base + 'info.php?p=serverList', true);
   xmlhttp2.send();
}

function initializePage() {
   "use strict";
   bindEvents();
   initializeVariable();
   initializeSID();
   initializePosition();
   childrenRemover(divPicto);
   childrenRemover(divPhrase);
   checkUpdates();
}


// Initialisation complete 
addEvent(window, "load", initializePage);
