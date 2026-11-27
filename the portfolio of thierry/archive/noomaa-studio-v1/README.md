# NooMaa® — Portfolio base

Een animated one-page portfolio met **6 projecten**, gebouwd met alleen HTML, CSS en vanilla JavaScript. Geen build step, geen dependencies.

Open `index.html` in je browser en het werkt.

---

## Structuur

```
index.html              Alle content (hero, 6 projecten, studio, contact, footer)
assets/css/styles.css   Alle styling, kleuren en animaties
assets/js/main.js       Loader, cursor, filters, scroll-reveal, parallax, menu
README.md               Dit bestand
```

## Wat zit erin?

- Intro-loader met oplopende teller (1× per sessie)
- Split-line hero-animatie en scroll-reveals
- Custom cursor met label (“View”, “Email”)
- Magnetische knoppen
- Parallax en hover-animatie op de projectcovers
- Filters op discipline (All / Brand / Digital / Editorial)
- Marquee, scroll-progress bar, actieve nav-state
- Dark/light theme met localStorage
- Mobiel menu (full-screen)
- `prefers-reduced-motion` wordt gerespecteerd
- Abstracte CSS-covers — geen afbeeldingen nodig

## Projecten aanpassen

De 6 projecten staan in `index.html`, elk met een `<!-- 01 -->`-comment. Per project pas je aan:

- **Titel** — `.project__title`
- **Jaar** — `.project__year`
- **Omschrijving** — `.project__desc`
- **Tags** — `.project__tags`
- **Coverwoord** — `.cover__word` (bv. “Verre”)
- **Coverkleur** — class `cover--1` t/m `cover--6` in `styles.css`
- **Link** — `href="#"` op de `.project__link` (vervang door je case-study URL)
- **Filtercategorie** — `data-categories="brand"` (meerdere mag: `"brand digital"`)

De filtertabs staan erboven. Werk ook de tellingen bij (`<span>06</span>`, enz.) als je projecten toevoegt of verwijdert.

### Eigen afbeeldingen gebruiken

Vervang de abstracte cover door een echte foto:

```html
<div class="cover cover--1">
  <img class="cover__img" src="assets/img/maison-verre.jpg" alt="Maison Verre campaign">
  <span class="cover__num">01</span>
  <span class="cover__tag">Brand identity</span>
  <span class="cover__view">View project <span>↗</span></span>
</div>
```

`.cover__img` vult de cover automatisch met `object-fit: cover`. Zet je afbeeldingen in `assets/img/`.

## Kleuren, type en spacing

Alles zit in `:root` bovenin `styles.css`:

```css
--bg: #0b0b0d;        /* achtergrond donker */
--text: #f3efe7;      /* tekst */
--accent: #ff5a3c;    /* oranje accent */
--green: #b8ff5a;     /* availability dot */
--radius: ...;        /* cover-radius */
```

Het lichte thema staat direct daaronder onder `[data-theme="light"]`.

Lettertypes: **Instrument Serif** (display) + **Inter Tight** (UI), geladen via Google Fonts. Verwisselen kan in de `<link>` in `index.html` en in `--font-display` / `--font-sans`.

## Placeholders die je moet vervangen

- Studio-naam **NooMaa®** (komt uit de onboarding-docs in deze map)
- E-mail **hello@noomaa.studio**
- Social links in de footer en het mobiele menu (`href="#"`)
- De 6 projectteksten, jaartallen en coverwoorden
- De statistieken in de Studio-sectie (08 jaar, 40+ projecten, 06 per jaar)
- Beschikbaarheid (“Booking Q1 2026”)
- Meta/OG-teksten in de `<head>`

## Lokaal draaien

Direct openen kan. Voor een nette lokale server:

```powershell
python -m http.server 8000
```

Daarna: <http://localhost:8000>

## Deployen

De map is statisch. Upload hem naar Netlify, Vercel, Cloudflare Pages of GitHub Pages — geen build-instellingen nodig. Zorg dat `index.html` in de root staat.

## Toegankelijkheid & performance

- Semantische secties, skip-link, focus-styles en `aria-*` op menu/filters
- Animaties vallen weg bij `prefers-reduced-motion: reduce`
- Geen framework, geen afbeeldingspayload; alleen twee webfonts
- Custom cursor wordt alleen actief bij een fijne pointer (muis)

## Tips

- De loader verschijnt één keer per sessie. Wil je hem altijd zien? Haal de `sessionStorage`-check uit de inline script in de `<head>`.
- Nieuwe projecten toevoegen? Kopieer een `<article class="project">`-blok en pas `data-categories` + de cover-class aan.
- De layout gebruikt een 12-koloms grid: `span 7` / `span 5` wisselen geeft meteen een nieuwe ritmiek.
