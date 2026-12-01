// push the styles inside style.css with javascript using chrome runtime
// this force loads all files (like images) linked inside your style.css

const stylesheet = document.createElement('link');

stylesheet.rel = 'stylesheet';
stylesheet.href = chrome.runtime.getURL('style.css');

(document.head || document.documentElement).appendChild(stylesheet);

// end js style push



// wait for the page HTML to be parsed (scripts inside this function)

document.addEventListener('DOMContentLoaded', () => {

    // my scripts



    // 1) simple text-based feature, replace the webpage's main heading



	// 2) something a bit more complicated, replace selected elements with lorem ipsum



	// 3) We wrap what we did in 2) in a function that we can loop every second 
	//    (so we can apply our changes to dynamically loading pages)



	// 4) Last example, we filter the text for words that we replace with other words



});


