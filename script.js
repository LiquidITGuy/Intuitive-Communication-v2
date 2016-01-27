/********************************************************************
* Module : 
* Description : 
* Date :  
* Auteur : Intuitive Communication
*********************************************************************/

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
var xhr, divPhrase, divPicto, a, base, sid, sessionid;

//@brief Initialise l'authentification de l'utilisateur
function loginFunction() {
   "use strict";
   xhr.onreadystatechange = function () { actualisationAutomatique(this); };
   xhr.open('GET', base + 'light.php?PHPSESSID=' + sessionid + '&sid=' + sid, true);
   xhr.send(null);
}

//@brief vérifie si l'utilisateur est connecté
function isLogged() {
   "use strict";
   return ((localStorage.sid !== null && localStorage.sid !== undefined));
}

//@brief teste si une image existe déjà avec le alt dans une div
//@param[in]: texte : contenu du alt de l'image
//@param[in]: nomDiv : nom de la div contenant les images sur la page
//@return : bool indiquant si l'image est non présente (true = image absente)
function imageNonPresente(contenuAlt, nomDiv) {
   "use strict";
   var enfantsDivTestee, nbElements, i;
   enfantsDivTestee = document.getElementById(nomDiv).children;
   nbElements = enfantsDivTestee.length;
   for (i = 0; i < nbElements; i++) {
      if (contenuAlt === enfantsDivTestee[i].alt) {
         return false;
      }
   }
   return true;
}

//@brief créé une image et l'initialise
//@return : image au format element html
function createImageBase(src, alt, fonctionOnClic) {
   "use strict";
   var image = document.createElement('img');
   image.src = src;
   image.alt = alt;
   image.onclick = fonctionOnClic;
   return image;
}


// hot implement
function createTextImage(text){
   "use strict";
   var canvas, ctx, image;
   image = document.createElement("img");
   canvas = document.createElement("canvas");
   canvas.height=100;
   canvas.width=100;
   ctx = canvas.getContext('2d');
   ctx.fillStyle = '#f90';
   ctx.fillRect(0, 0, canvas.width, canvas.height);
   ctx.fillStyle = '#fff';
   ctx.font = '10px sans-serif';
   ctx.fillText(text, 10, canvas.height / 2 - 15);
   image.src = canvas.toDataURL();
   return image;
}


function addKeyboardEntry(text){
   "use strict";
   var image = createTextImage(text);
   document.getElementById("phrase").appendChild(image);
   image.dataset.ecrit =  text;
}

function showKeyboard(){
   "use strict";
   var text = prompt("Entrez la suite de votre phrase", "Votre texte");
   if(text !== null){
      addKeyboardEntry(" " + text);
   }
}


/**
*@brief ajoute l'image a une div après avoir vérifié qu'elle n'existait pas déjà si nécéssaire
*@param[in] : image : image à ajouter à la div
*@param[in] : nomDiv :div dans laquelle on souhaite ajouter l'image
*@param[in] : testerExistance : boolean indiquant si on insere l'image dans la div si elle y est déjà présente
*@return : boolean indiquant si l'insertion à eu lieu ou l'image
**/
function ajoutImageDiv(image, nomDiv, testerExistance) {
   "use strict";
   var inserer, div, theDiv;
   inserer = true;
   div = document.getElementById(nomDiv);
   if (testerExistance) {
      inserer = imageNonPresente(image.alt, nomDiv);
   }
   if (inserer) {
      if (nomDiv !== "phrase") {
         theDiv = document.createElement("span");
         theDiv.appendChild(image);
         theDiv.className = "picto";
         image = theDiv;
      }
      div.appendChild(image);
   }
   if (!inserer) {
      return inserer;
   }
   return image;
}


/**
*@brief créé l'image et la met dans la div
*@param[in] : src : adresse de l'image
*@param[in] : alt : texte de remplacement de l'image
*@param[in] : classe :  style à appliquer à l'image (classe)
*@param[in] : fonction: fonction à attribuer au clic sur l'image
*@param[in] : nomDiv :div dans laquelle on souhaite ajouter l'image
*@param[in] : testerExistance : boolean indiquant si on insere l'image dans la div si elle y est déjà présente
*@return : boolean indiquant si l'insertion à eu lieu
**/
function creerImageComplet(src, alt, fonction, nomDiv, testerExistance) {
   "use strict";
   var image, theDiv;
   image = createImageBase(src, alt, fonction);
   return ajoutImageDiv(image,  nomDiv, testerExistance);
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

/**
*@brief Mise a jour du contenu grace au xhr
*@param[in] : mot : categories suivant le mot
*@param[in] : text : mot précédant le mot actuel
*@TODO : donner le mot actuel pour enregistrement en bdd
**/
function majContenu(mot, text) {
   "use strict";
	// cf : initialisation qui defini le xhr
/*    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(localisationOK, localisationKO);
    } else {
        //x.innerHTML = "Geolocation is not supported by this browser.";
*/
   xhr.open('GET', base + 'light.php?cat=' + mot + '&PHPSESSID=' + sessionid + '&sid=' + sid + '&motPrec=' + text + '&pers=' + document.getElementById("phrase").children[0].dataset.id, true);
	xhr.send(null);

    //}
}

/**
*@brief Action à la selection d'un pictogramme
*@param[in] : o : objet déclencheur de la séléction
**/
function selectionnePicto(o) {
   "use strict";
   ajoutImageDiv(o, divPhrase, false);
   o.onclick = function () { retourMot(); };
   viderConteneur(divPicto);
   majContenu(o.dataset.suite, o.dataset.id);
}

/**
*@brief Initialise le tableau des pictogrammes
*@TODO Plein de trucs
**/
function initializeImages(tableau) {
   "use strict";
   var  existant, i, conteneur, image, fonction;
   fonction = function () { selectionnePicto(this); };
   image = creerImageComplet(tableau.image, tableau.id, fonction, divPicto, true);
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
//@TODO Plein de trucs + reduire la complexité
function initializeModele(mots) {
   "use strict";
   var i, images, noMot, node, suites, baseTest;
   baseTest = "http://178.33.251.176/ic-server/";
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

//@brief réucpère la phrase séléctionnée
function getPhraseALire() {
   "use strict";
   var phrase, i, nbElem, listO;
   phrase = "";
   listO = document.getElementById(divPhrase).children;
   nbElem = listO.length;
   for (i = 0; i < nbElem; i++) {
      phrase += listO[i].dataset.ecrit + " ";
   }
   phrase += getAddedText();
   return phrase;
}

//@brief lis la phrase et l'affiche
function listen() {
   "use strict";
   var phrase;
   phrase = getPhraseALire();
   responsiveVoice.speak(phrase);
   affiche(phrase);
}

//@brief ajoute un evenement à un objet
function addEvent(obj, event, fct) {
   "use strict";
   if (obj.attachEvent) { //Est-ce IE ?
      obj.attachEvent("on" + event, fct); //Ne pas oublier le "on"
   } else {
      obj.addEventListener(event, fct, true);
   }
}

//@brief ajoute un evenement à un objet via son id
function addEventForId(id, event, fonction) {
   "use strict";
   var object;
   object = document.getElementById(id);
   addEvent(object, event, fonction);
}

//@brief Vide un element HTML de tous ses fils depuis un id
//@return : nombre d'élements supprimés
function viderConteneur(nomDiv) {
   "use strict";
   var conteneur, nbElem;
   nbElem = 0;
   conteneur = document.getElementById(nomDiv);
   while (conteneur.firstChild) {
      conteneur.removeChild(conteneur.firstChild);
      nbElem++;
   }
   return nbElem;
}


//@brief Initialise la session d'utilisateur de l'application
//@TODO sécuriser appels distants

function initializeSID() {
	"use strict";
   var xmlhttp2;
   xmlhttp2 = new XMLHttpRequest();

   xmlhttp2.onreadystatechange = function () {
      if (xmlhttp2.readyState === 4 && xmlhttp2.status === 200) {
         sessionid = xmlhttp2.responseText;
         localStorage.sessionid = sessionid;
         if (!isLogged()) {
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

//@brief initialise toutes les variables
function initializeVariable() {
   "use strict";
   base = "http://178.33.251.176/ic-server/";
	//Ne pas supprimer lien de test en local damien
   //base = "http://localhost:81/ic-server/"	
   xhr = new XMLHttpRequest();
   divPhrase = "phrase";
   divPicto = "picto";
}


//brief cache un élément de la page
function hideAddFormPicto()
{
	document.getElementById('AddFormPicto').style.display = 'none';
}

function showAddFormPicto()
{
	document.getElementById('AddFormPicto').style.display = 'inherit';
}


//@brief binde les évenements
function bindEvents() {
   "use strict";
   addEventForId("back", "click", retourMot);
   addEventForId("listenee", "click", listen);
   addEventForId("initialize", "click", initializePage);
   addEventForId("keyboard", "click", showKeyboard);
   addEventForId("showAddFormPicto", "click", showAddFormPicto);
   addEventForId("hideAddFormPicto", "click", hideAddFormPicto);
   addEventForId("info", "click", notImplementedYet);
   addEventForId("font", "click", closePhrase);
   addEventForId("popup", "click", closePhrase);
}

//@brief Initialise la page
function initializePage() {
   "use strict";
   hideAddFormPicto();
   bindEvents();
   initializeVariable();
   initializeSID();
   viderConteneur(divPicto);
   viderConteneur(divPhrase);
}



// Initialisation complete 
addEvent(window, "load", initializePage);
