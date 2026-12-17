# oracularis.github.io

The home page of the Smart IS product guides, published by GitHub Pages at
https://oracularis.github.io/. Each guide lives in its own repository and is published at
https://oracularis.github.io/<repository>/.

## Change the page

Everything the page says is in **`guides.json`**: the hero, **Start here**, the guides by group,
the About section, the contact band and the footer.

1. Edit `guides.json`.
2. Run `node build.mjs` (Node.js 18 or newer; nothing to install). It writes `index.html`, and
   stops with the reason if a guide lacks a field, is listed twice or names a logo that is not
   in `logos/`.
3. Open `index.html` in a browser to check it, then commit `guides.json` and `index.html`
   together. GitHub Pages publishes the `main` branch as it is: there is no build on GitHub.

## Add a guide

Add an entry to a group's `guides` in `guides.json`:

```json
{ "id": "smartide", "name": "Smart IDE", "logo": "logos/smartide.svg", "shape": "mark", "text": "One line on what the product does." }
```

- `id`: the guide's repository, so its address is `/<id>/`.
- `logo`: the product's own logo, copied into `logos/` (never linked from another site), on a
  white background: a PNG about 96 pixels high, or an SVG. `"shape": "mark"` shows a square logo
  in a square tile; leave it out for a wide logo with the product's name in it.
- `text`: one sentence, taken from the product's own guide or from smart-is.com.
- `tag` (optional): a short label beside the name, such as "Start here".

## What is where

| Path | What it is |
|------|------------|
| `guides.json` | All the page's words, links and pictures |
| `build.mjs` | Writes `index.html` from `guides.json` |
| `index.html` | The page GitHub Pages serves; written by `build.mjs`, never edited by hand |
| `style.css` | The look: Smart IS navy and orange, the guides' type and greys, light and dark |
| `filter.js` | Filters the cards as you type in the search box; `/` jumps to it |
| `logos/` | Each product's logo, and the Smart IS logo |
| `images/` | The hero's pictures (`.webp`), one for light and one for dark mode |
| `fonts/` | Inter, served from this site (SIL Open Font License, `Inter-LICENSE.txt`) |

The page uses no outside service: fonts, pictures and scripts are all served from this
repository. It follows the reader's light or dark setting, and leaves out its motion when the
reader asks for reduced motion.
