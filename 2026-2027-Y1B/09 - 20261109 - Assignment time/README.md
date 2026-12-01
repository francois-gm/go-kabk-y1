# Class 9, 2026/11/09

## Intro (15min)

- *A website you like*

## Tutorial: web extension starter kit (1h30)

1) Create a folder named `my-extension-project`.
2) Create your `manifest.json` file inside your project folder.

Add this in your file:

```
{
    "manifest_version": 3,
    "name": "My extension project",
    "description": "My extension description",
    "version": "1.0",
    "icons": {
      "16": "icons/icon.png",
      "32": "icons/icon.png",
      "48": "icons/icon.png",
      "128": "icons/icon.png"
    },
    "action": {
        "default_icon": {
            "16": "icons/icon.png",
            "32": "icons/icon.png",
            "48": "icons/icon.png",
            "128": "icons/icon.png"
        }
    },
    "content_scripts": [
        {   
            "matches": [
                "<all_urls>"
            ],
            "js": ["script.js"],
            "css" : ["style.css"]
        }
    ],
    "web_accessible_resources": [
        {
            "matches": [
                "<all_urls>"
            ],
            "resources": ["resources/*", "style.css"]
        }
    ]
}
```

The `manifest.json` is an essential file for your project. A bit like the `head` of your HTML document, it provides metadata regarding your project.

In this example, we linked a `script.js` and `style.css` file, these apply to **all** URLs visited by us. By changing the value of `matches` or setting an `exclude_matches` name/value, we can choose which URLs apply our scripts and styles. We can also offer different stylesheets based on different URLs. See the full documentation on [manifest.json on the MDN website](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json).

Examples with `matches`:

```
            ...
            "matches": [
                "https://www.theguardian.com/*",
                "https://www.hetparool.com/*"
            ],
            "exclude_matches": [
                "https://www.theguardian.com/help/terms-of-service"
            ],
            ...
```

...applies to the two websites mentionned in *matches* (the `*` is called a *wildcard*, and it means that all URLs after the slash will work as well), but excludes a specific terms-of-service subpage.

If you are using files in your project (webfonts, images), they need to be preconnected within your manifest.json file by using the `web_accessible_resources` key.

```
    ...
    "web_accessible_resources": [
        {
            "matches": [
                "<all_urls>"
            ],
            "resources": ["resources/*", "style.css"]
        }
    ]
    ...
```

In this template, all files under the `resources` are accessible for your extension, you can use them in the following ways:

- Either within your CSS, by using the value `background-image: url(resources/image/my-image.jpg);`, as an example;
- Or with javascript, using `chrome.runtime.getURL`, like in the line `img.src = chrome.runtime.getURL('resources/image/cat-on-couch.jpg');`, as an example.

3) Create a new file named `script.js`, located in the root of your `my-extension-project` folder.

4) In the `script.js` file, paste this:

```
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






});
```

- This code will force the loading of the `style.css` file via JavaScript as well, making sure the files (images, fonts) you link inside your style.css file load within your extension.
- You JavaScript code will be located after the `// my scripts` comment, inside the `DOMContentLoaded` event listener.

5) Create a new file named `style.css`, located in the root of your `my-extension-project` folder.
6) Create a `resources` folder in the root of your `my-extension-project` folder. Create an `icons` folder. Inside that `icons` folder, drop a file called `icon.png`.
7) Inside the `resources` folder, you can add your images, videos, sounds, or other type of files you'd like to load inside your project.

## Extension structure, a primer

Previously, we created a manifest.json file as well as other files that we refered to in our manifest. An extension might use several components, which should be located within your extension folder and can be:

- **Background scripts**: Scripts that respond to browser events.
- **Icons**: for the extension and any buttons it might define.
- **Sidebars, popups, and options pages**: HTML documents that provide content for various user interface components.
- **Content scripts**: JavaScript included with your extension, that you will inject into web pages.
- **Web-accessible resources**: make packaged content accessible to web pages and content scripts.


For this assignment, we will mainly work with content scripts and web accessible ressources.

<img src="webextension-anatomy.png" alt="Folder structure of an extension" width="450" height="auto">

Read more on [Anatomy of a Web Extension, on the MDN website](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Anatomy_of_a_WebExtension).

## Installing and debugging your web extension

**Load an unpacked extension**

1) Go to: `chrome://extensions/` (type this in your Chrome browser's address bar), **or** click on the **Extensions** menu puzzle button and select **Manage Extensions**, **or** click on **Window**, and **Extensions**.
2) Activate the **developer mode** (toggle switch on the top right of the window)
3) Click on the **Load unpacked** button
4) Locate and select the folder of your extension (`my-extension-project`).

<img src="webextension-install.png" alt="Install an extension" width="450" height="auto">

**Pin the extension**

By default, when you load your extension locally, it will appear in the extensions menu (Puzzle). Pin your extension to the toolbar to quickly access your extension during development.

**Reload the extension**

In order to **view** the changes you make to your extension files, you not only need to **save** your changes, but you also need to **reload** your extension (in addition to the webpage you're at). In order to do so, you need to click on the **`↻`** button.

**Debug the extension**

When errors are logged, they will appear under a red **Error** button located next to the **Details** and **Delete** buttons. Click on that button and you can see a log with the parts of your code that are causing issues.

<img src="webextension-debug.png" alt="Debug an extension" width="450" height="auto">

This is how a debugging log will look like:

<img src="webextension-debug-log.png" alt="Debugging log" width="450" height="auto">

You can also install the `web-ext` command-line tool (with Terminal on Mac, or Command Prompt on Windows). This will allow the browser extension to automatically refresh itself. Read more and install instructions on [Firefox Extension Workshop](https://extensionworkshop.com/documentation/develop/getting-started-with-web-ext/).

**Use the JavaScript `console` for debugging**

To use the **console** (in **developer tools**) from within the content script, do as you would do to access the console if you were debugging a traditional website, then click the dropdown arrow next to `top` and select the extension.

<img src="webextension-console.png" alt="Using the developer tool console for debugging an extension" width="450" height="auto">

## Extensions, basic CSS and JS actions

1) Quick styling demonstration:
   - Change the font of the whole document.
   - Add content before and after titles.
   - Add various stylings (change color, background color, etc).
   - Use the developper tool to target elements on a webpage and styling it differently.
  
2) Use JavaScript to inject basic HTML elements and add new functions to the page:
   - CreateElement, innerHTML.
   - Create a click function that hides text when clicked on it.

## Extensions, further ressources:

- [Anatomy of an extension on MDN](https://developer.mozilla.org/fr/docs/Mozilla/Add-ons/WebExtensions/Anatomy_of_a_WebExtension)
- Browse through [extension examples by functionalites on MDN](https://developer.mozilla.org/fr/docs/Mozilla/Add-ons/WebExtensions/Examples)
- And see [their code on Github](https://github.com/mdn/webextensions-examples)
- [Modify a page, on MDN](https://developer.mozilla.org/fr/docs/Mozilla/Add-ons/WebExtensions/Modify_a_web_page)
- [Extension tutorial using the "popup" feature, on MDN](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Your_second_WebExtension)
- [User interfaces modules](https://developer.mozilla.org/fr/docs/Mozilla/Add-ons/WebExtensions/user_interface) of web extensions on MDN
- [Getting started](https://developer.chrome.com/docs/extensions/get-started?hl=en), on Chrome for developers
- [Create a "tabs" manager](https://developer.chrome.com/docs/extensions/get-started/tutorial/popup-tabs-manager?hl=en), on Chrome for developers
- [Chrome advanced developer ressources](https://developer.chrome.com/docs/extensions/develop?hl=en)

## *Web intervention* assignment time

(see spreadsheet)

