# The problem
I have been using an [extension](https://chromewebstore.google.com/detail/no-google-ai-overview/ejhnffognpkdgpflpbafcgpfogkknlgo) that seems to not work anymore. It was suppose to add `&tbs=1` at the end of every search at [google.com](https://www.google.com/search?client=opera-gx&q=google+overview&sourceid=opera&ie=UTF-8&oe=UTF-8&tbs=1), which disabled Google AI Overview. It seems last updates have broken the extension for Opera as test showed it works fine on Google Chrome.

# The fix
The extension in this repository uses `chrome.webNavigation.onBeforeNavigate` and `chrome.tabs.update()` to redirect the search link into one with `&tbs=1` added instead of using `declarativeNetRequest`.

# The process
I have used free ChatGPT in order to find what's wrong and write the lightweight extension that works.

YES.
I used the AI to destroy the AI. It nearly killed me, but the work is done. 

# Installation for non-IT people
Guide how to install it:
- Click on big blue button that says `< > Code` on the top of the website
- Choose `Download ZIP` at the very bottom of the pop-up list
- Right click on the file and unpack it on your computer
- In Opera, open `opera://extensions/`
- Enable `Developer Mode` at the right corner of the list of installed extension
- This shows you option `Load unpacked`, click it
- Find the folder `no-ai-overview-opera-gx-fix-main`, double click and go inside of it
- Then click once on the folder `no-ai-overview-opera-gx-fix-main` and confirm it by `Select folder`
- The extension should be now loaded to Opera. Try to google something, results should be without any Google AI Overview :)
