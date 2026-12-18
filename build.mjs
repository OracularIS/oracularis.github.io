// Builds index.html from guides.json: `node build.mjs`. Node's built-in modules only.
// Commit the index.html it writes; GitHub Pages publishes the repository as it is.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const here = (file) => new URL(file, import.meta.url);
const d = JSON.parse(readFileSync(here('./guides.json'), 'utf8'));

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const problems = [];
const needFile = (file, what) => {
  if (!existsSync(here(`./${file}`))) problems.push(`${what}: ${file} does not exist`);
  return file;
};

const check = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
const arrow = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const search = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';

// The Smart IS logo: ink letters on the light theme, the original white ones on the dark theme.
const logo = (lazy = '') =>
  `<picture><source srcset="${needFile('logos/smart-is.png', 'Smart IS logo')}" media="(prefers-color-scheme: dark)"><img src="${needFile('logos/smart-is-ink.png', 'Smart IS logo')}" alt="Smart IS" width="152" height="32"${lazy}></picture>`;

const ids = new Set();
const card = (g) => {
  if (ids.has(g.id)) problems.push(`guide "${g.id}" is listed twice`);
  ids.add(g.id);
  for (const key of ['id', 'name', 'logo', 'text']) if (!g[key]) problems.push(`guide "${g.id ?? g.name}" needs "${key}"`);
  needFile(g.logo, `logo of ${g.name}`);
  return `<a class="card" href="/${esc(g.id)}/" data-search="${esc(`${g.name} ${g.text}`.toLowerCase())}">
          <span class="plate${g.shape === 'mark' ? ' mark' : ''}"><img src="${esc(g.logo)}" alt="" loading="lazy" decoding="async"></span>
          <span class="name">${esc(g.name)}${g.tag ? ` <span class="tag">${esc(g.tag)}</span>` : ''}</span>
          <span class="text">${esc(g.text)}</span>
          <span class="go">Open guide ${arrow}</span>
        </a>`;
};

const total = d.groups.reduce((n, g) => n + g.guides.length, 0);
const { hero, start, about, cta, footer } = d;
const shot = hero.shot;
needFile(shot.light, 'hero picture');
needFile(shot.dark, 'hero picture');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>${esc(d.title)}</title>
  <meta name="description" content="${esc(d.description)}">
  <link rel="icon" href="logos/smartide.svg" type="image/svg+xml">
  <link rel="preload" href="fonts/inter-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="style.css">
  <script src="filter.js" defer></script>
</head>
<body>
  <a class="skip" href="#guides">Skip to the guides</a>
  <header class="top">
    <div class="wrap">
      <a class="brand" href="/" aria-label="Smart IS product guides, home">${logo()}<span class="docs">Docs</span></a>
      <nav aria-label="Site"><a href="#guides">Guides</a><a href="https://www.smart-is.com/contact/">Contact us</a><a class="site-link" href="https://www.smart-is.com/">Visit Smart IS<svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2h6v6M10 2 3 9"/></svg></a></nav>
    </div>
  </header>
  <main>
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">${esc(hero.eyebrow)}</p>
          <h1>${esc(hero.title)}</h1>
          <p class="lead">${esc(hero.lead)}</p>
          <label class="search">${search}
            <input id="q" type="search" placeholder="Find a product guide (${total} guides)" autocomplete="off" aria-label="Find a product guide" aria-controls="guides">
            <kbd aria-hidden="true">/</kbd>
          </label>
          <ul class="badges" aria-label="About Smart IS">
            ${hero.badges.map((b) => `<li>${check}${esc(b)}</li>`).join('\n            ')}
          </ul>
        </div>
        <figure class="shot">
          <a href="/${esc(shot.guide)}/">
            <picture>
              <source srcset="${esc(shot.dark)}" media="(prefers-color-scheme: dark)">
              <img src="${esc(shot.light)}" alt="${esc(shot.alt)}" width="1280" height="800" fetchpriority="high">
            </picture>
          </a>
          <figcaption>${esc(shot.caption)}</figcaption>
        </figure>
      </div>
    </section>

    <section class="start wrap" aria-labelledby="start-title">
      <h2 id="start-title">${esc(start.title)}</h2>
      <ol>
        ${start.steps.map((s, i) => `<li><a class="step" href="${esc(s.href)}"><span class="num">${i + 1}</span><span class="name">${esc(s.title)}</span><span class="text">${esc(s.text)}</span></a></li>`).join('\n        ')}
      </ol>
    </section>

    <div class="wrap groups" id="guides">
${d.groups
  .map(
    (g) => `      <section class="group" aria-labelledby="g-${esc(g.title.toLowerCase().replace(/[^a-z]+/g, '-'))}">
        <div class="ghead"><h2 id="g-${esc(g.title.toLowerCase().replace(/[^a-z]+/g, '-'))}">${esc(g.title)}</h2>${g.blurb ? `<p>${esc(g.blurb)}</p>` : ''}</div>
        <div class="grid">
        ${g.guides.map(card).join('\n        ')}
        </div>
      </section>`,
  )
  .join('\n')}
      <p id="none" role="status" hidden>No guide matches. Try another product name.</p>
    </div>

    <section class="about">
      <div class="wrap about-grid">
        <div>
          <h2>${esc(about.title)}</h2>
          <p>${esc(about.text)}</p>
        </div>
        <ul>
          ${about.points.map((p) => `<li><strong>${esc(p.title)}</strong><span>${esc(p.text)}</span></li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <section class="cta wrap">
      <div>
        <h2>${esc(cta.title)}</h2>
        <p>${esc(cta.text)}</p>
      </div>
      <a class="button" href="${esc(cta.button.href)}">${esc(cta.button.text)} ${arrow}</a>
    </section>
  </main>

  <footer class="foot">
    <div class="wrap foot-grid">
      <div class="foot-brand">
        ${logo(' loading="lazy"')}
        <p>${esc(footer.tagline)}</p>
        <address>
          <a href="mailto:${esc(footer.contact.email)}">${esc(footer.contact.email)}</a><br>
          <a href="tel:${esc(footer.contact.phone.replace(/\s/g, ''))}">${esc(footer.contact.phone)}</a><br>
          ${esc(footer.contact.address)}
        </address>
      </div>
      ${footer.columns
        .map((c) => `<nav aria-label="${esc(c.title)}"><h2>${esc(c.title)}</h2>${c.links.map((l) => `<a href="${esc(l.href)}">${esc(l.text)}</a>`).join('')}</nav>`)
        .join('\n      ')}
    </div>
    <div class="wrap legal">
      <span>${esc(footer.copyright.replace('{year}', String(new Date().getFullYear())))} ${esc(footer.notice)}</span>
      <span>${footer.legal.map((l) => `<a href="${esc(l.href)}">${esc(l.text)}</a>`).join('')}</span>
    </div>
    <p class="wrap trademarks">${esc(footer.trademarks)}</p>
  </footer>
</body>
</html>
`;

if (problems.length) {
  console.error(`guides.json:\n${problems.map((p) => `  ${p}`).join('\n')}`);
  process.exit(1);
}
writeFileSync(here('./index.html'), html);
console.log(`index.html: ${total} guides in ${d.groups.length} groups`);
