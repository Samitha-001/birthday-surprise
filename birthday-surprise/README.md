# Birthday Surprise Website

A simple, mobile-friendly "birthday surprise" page: envelope → cake with candles →
photo gallery → letter with a typing effect → gift box with a final message.

## How to personalize it

1. **Photos** — replace the 6 files in `assets/photos/` (`photo1.jpg` … `photo6.jpg`)
   with your own pictures, keeping the exact same file names. If you have more or
   fewer photos, copy/remove `<img>` lines in `index.html` inside the
   `<div class="gallery">` block.
2. **Letter + final message** — open `script.js` and edit the two variables at the
   very top: `letterMessage` and `finalMessage`.
3. **Music (optional)** — put an mp3 file at `assets/music/birthday-song.mp3`
   (must be named exactly that, or update the `src` in `index.html`). If you skip
   this, the music button just won't play anything — nothing breaks.
4. **Colors** — the pink theme lives in `style.css`. Search for `#e91e63` (the main
   pink) and `#ffe3ec`/`#ffd1dc` (the background gradient) if you want to change it.

## How to preview it before publishing

Just double-click `index.html` to open it in your browser. Every "Continue" button
and tap works locally, no server needed.

## How to deploy it for free (GitHub Pages)

See the deployment guide you were given in chat. Short version:
1. Create a GitHub repo named `birthday-surprise`.
2. Upload these files to it (keeping the folder structure).
3. In the repo, go to **Settings → Pages**, set source to the `main` branch, root folder.
4. GitHub gives you a link like `https://yourusername.github.io/birthday-surprise/`.
5. Send that link to her.

**Note:** GitHub Pages sites on a public repo are visible to anyone with the link —
don't upload anything you wouldn't want publicly accessible.
