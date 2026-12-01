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



    // example 3) add an image (see also extra CSS in the style.css)

    const img = document.createElement('img');

    img.src = chrome.runtime.getURL('resources/cat-on-couch.jpg');
    img.classList.add('my-image');

    document.body.appendChild(img);



    // example 4) add an audio

    document.addEventListener('click', () => {

        const audio = new Audio(
            chrome.runtime.getURL('resources/gong.mp3')
        );

        audio.play();

    });


});
