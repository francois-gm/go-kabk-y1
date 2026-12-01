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



  // no js yet in this example



});


