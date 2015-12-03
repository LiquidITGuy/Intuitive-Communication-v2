
function loadScript(url, callback)
{
    // Adding the script tag to the head as suggested before
    var head = document.getElementsByTagName('head')[0];
    var script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = url;

    // Then bind the event to the callback function.
    // There are several events for cross browser compatibility.
    script.onreadystatechange = callback;
    script.onload = callback;

    // Fire the loading
    head.appendChild(script);
}

loadScript("http://code.responsivevoice.org/responsivevoice.js");

function hespeak(phrase){
	var listLang = responsiveVoice.getVoices();
	console.info(speechSynthesis)
	console.info(listLang);
	changeLangage(getFrenchLangAvailable(listLang));

	/*
	var ua = navigator.userAgent.toLowerCase();
	var isAndroid = (ua.indexOf("android") > -1); //&& ua.indexOf("mobile");
	if(isAndroid){
		//xchangeLangage("French France");
		//changeLangage("Google Français");
		console.info("android");
		//changeLangage("French Female");
	}
	else{
		changeLangage("French Female");
	}
	*/
	responsiveVoice.speak(phrase);
	//responsiveVoice.speak(phrase, getFrenchLangAvailable(listLang));
}

function changeLangage(langue){
	responsiveVoice.setDefaultVoice(langue)
}

function getFrenchLangAvailable(list){
var i;
	for (i in list){ 
		if(list[i].name.toLowerCase().indexOf("french") >-1 || list[i].name.toLowerCase().indexOf("fra")>-1 ){
			console.warn(list[i].name);
			return list[i].name;
		}
	}


}
