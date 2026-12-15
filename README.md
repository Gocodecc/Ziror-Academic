# Ziror — academic homepage

A static personal academic site (no build step, no framework). Open `index.html`
directly or serve the folder with any static server.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home: About me, Research (cards with figures), Writing |
| `papers.html` | Manuscripts under review, grouped by where they were submitted |
| `writing/core.html`, `writing/trace.html`, `writing/latent-view.html` | Long-form notes on three of the papers |
| `profile.js` | Name, bio, interests — edit this to change the sidebar |
| `papers.js` | The manuscript list on `papers.html` |

## Local preview

```
python -m http.server 8123 --bind 127.0.0.1
```

then open http://127.0.0.1:8123/index.html

## Publishing on GitHub Pages

Push this folder to a repository, then in the repository settings open
**Pages → Build and deployment → Source: Deploy from a branch** and pick
`main` / `/ (root)`. The site appears at `https://<user>.github.io/<repo>/`.
`.nojekyll` is already present so GitHub serves the files as they are.

## Notes

- Authors on the papers page and in the notes are written as **First author**
  only; no names appear anywhere on the site.
- `works/` holds the seven submitted PDFs locally. It is listed in `.gitignore`
  so the manuscripts under review never reach the public repository.
