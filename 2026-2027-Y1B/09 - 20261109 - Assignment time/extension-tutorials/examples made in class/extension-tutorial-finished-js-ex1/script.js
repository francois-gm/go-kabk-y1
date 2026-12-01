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



  // example 1, insert html with insertAdjacentHTML

  const target = document.querySelector("h1");

  if(target){

    target.insertAdjacentHTML("afterend", "<p id='special-extension-subtitle'><a href='https://www.google.com/search?q=can+too+much+internet+cause+fun'>Read why</a> too much internet can alter your mood.</p>");

  }



});


