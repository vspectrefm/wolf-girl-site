# I’m Socialising a Wolf Girl Accused of Murder: companion site

Static HTML, CSS and JavaScript. No build step, backend or tracking. Fonts load from Google Fonts.

## Deploy to GitHub Pages
1. Unzip, then upload the **contents** of the folder to the root of your repository (`index.html` must be at the top level).
2. In the repository, open Settings, then Pages.
3. Choose "Deploy from a branch", select `main` and `/ (root)`, and save.

## Add the play link
In `script.js`, set `const STORY_URL = "https://your-link";`. Both Play on OoC buttons stay disabled until it starts with `https://`.

## Art and text
- Replace placeholders as listed in `ASSET_MANIFEST.md`, then update the `alt` text to match the real art.
- Cast text is in the `CAST` list in `script.js`. Other text is in `index.html`.
- Briar’s quoted line on the page was written as sample dialogue. Change or remove it as you like.
- Keep late-game art and spoilers out of the repository.
