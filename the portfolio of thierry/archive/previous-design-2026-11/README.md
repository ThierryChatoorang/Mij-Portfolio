# Thierry Chatoorang — Portfolio

Persoonlijke portfolio-website met vijf projecten, in twee ontwerpen:

- **Lichte editie** → `index.html` — warm papier, veel wit, rood accent
- **Donkere editie** → `dark.html` — zwart, zuur groen, grote typografie

Beide edities hebben een **Nederlands/Engels-schakelaar**. De gekozen taal wordt onthouden via `localStorage` en werkt door op beide pagina's. Er is geen build step en er zijn geen dependencies: open een bestand en het werkt.

## Lokaal bekijken

Direct openen kan, maar voor de mooiste test gebruik je een lokale server:

```powershell
php -S 127.0.0.1:8090
```

Ga daarna naar <http://127.0.0.1:8090/>.

Een andere statische server mag ook:

```powershell
npx serve .
```

## Structuur

```
index.html                  Lichte editie
dark.html                   Donkere editie
robots.txt
assets/
  css/light.css             Styling lichte editie
  css/dark.css              Styling donkere editie
  js/site.js                Taalwissel, menu, scroll-reveals, cursor
  img/                      Projectcovers, portret, favicon, OG-image
  files/CV-Thierry-Chatoorang.pdf
archive/                    Niet nodig voor de site (uitgesloten van deploy)
  noomaa-studio-v1/         Oude designsite, bewaard als archief
  private-docs/             Interne Atelier NooMaa-documentatie
.gitignore
.vercelignore
```

`archive/` staat in `.gitignore` en `.vercelignore`, zodat de oude designsite en de interne documenten niet per ongeluk mee worden gepubliceerd.

## De vijf projecten

| # | Project | Soort | Link |
|---|---------|-------|------|
| 01 | Atelier NooMaa | Full-stack webshop + bankconfigurator | Privérepository — demo op aanvraag |
| 02 | WeatherWatchers | Android-weerapp (Kotlin) | [GitHub](https://github.com/ThierryChatoorang/WeatherWatchers) |
| 03 | CineTrack | Film- en seriewatchlist (PHP/MySQL) | [GitHub](https://github.com/ThierryChatoorang/CINETRACK-3) |
| 04 | Studio Lime 3.0 | Geanimeerde one-page site | [Live](https://studio-lime-3-0.vercel.app/) · [GitHub](https://github.com/ThierryChatoorang/studio-lime-3.0) |
| 05 | AI Code Reviewer | AI-tool voor codefeedback | [GitHub](https://github.com/ThierryChatoorang/AI-code-review) |

De covers van CineTrack, Studio Lime en AI Code Reviewer zijn echte screenshots van de projecten. De Atelier NooMaa-cover is de homepage van het project. WeatherWatchers gebruikt een nagemaakte UI-impressie in de huisstijl van de app, omdat de app zelf een Android-build is.

## Teksten en vertalingen aanpassen

De Nederlandse tekst staat direct in de HTML. De Engelse vertaling staat in `assets/js/site.js` onder `I18N.en`. Dezelfde keys worden gebruikt in beide edities.

- `data-i18n="key"` → vervangt de tekst van het element
- `data-i18n-html="key"` → vervangt de inhoud inclusief `<br>` en `<em>`
- `data-i18n-attr="attr:key"` → vervangt een attribuut, bijvoorbeeld `alt` of `aria-label`

Zoek je bijvoorbeeld de Engelstalige hero-tekst:

```js
'hero.title1': 'I build websites',
'hero.title2': 'that hold up.',
```

Pas je de Nederlandse tekst aan, doe dat dan op twee plekken: in de HTML én in de `I18N.nl`-tekst als je de begintekst gelijk wilt houden. De pagina gebruikt de HTML als eerste render en de dictionary voor de taalschakelaar.

## Projecten aanpassen

Elk project staat in beide HTML-bestanden. De volgorde is:

1. Atelier NooMaa (uitgelicht, groot blok)
2. WeatherWatchers
3. CineTrack
4. Studio Lime 3.0
5. AI Code Reviewer

Per project pas je aan:

- titel en jaar
- `data-i18n`-key van de beschrijving
- tags
- link(s)
- cover in `assets/img/`

De projectbeschrijvingen staan in `assets/js/site.js` onder `p1` tot en met `p5`.

## CV en contact

- E-mail: `chatoorangthie@gmail.com`
- Telefoon: `+31 6 16710854`
- CV: `assets/files/CV-Thierry-Chatoorang.pdf`
- GitHub: <https://github.com/ThierryChatoorang>
- LinkedIn: <https://www.linkedin.com/in/thierry-chatoorang-495844354/>

Het CV staat bewust lokaal in de site. Vervang het bestand als je een nieuwere versie hebt; de bestandsnaam wordt op meerdere plekken gebruikt.

## Deployen

De site is volledig statisch. Geschikt voor Vercel, Netlify, Cloudflare Pages of GitHub Pages.

- **Vercel/Netlify:** importeer de map of repository, geen build command, output = root.
- **GitHub Pages:** zet de bestanden in de root van de repository en kies `Deploy from a branch` → `main` → `/ (root)`.

`index.html` is de standaardpagina. `dark.html` is de donkere editie.

### Let op bij social previews

De OG-image staat op `assets/img/og-cover.jpg` (1200 × 630). In de HTML staat een relatieve URL. Voor Twitter/X, WhatsApp en LinkedIn is een absolute URL nodig zodra de site live staat. Vervang dus na deployment:

```html
<meta property="og:image" content="https://jouw-domein.nl/assets/img/og-cover.jpg">
```

in zowel `index.html` als `dark.html`.

## Toegankelijkheid en performance

- Semantische HTML, skip-link, zichtbare focus-stijlen en `aria`-attributen
- Mobiel menu met Escape, focus-terugkeer en focus-trap
- `prefers-reduced-motion` schakelt animaties en de custom cursor uit
- Geen framework of build step; alleen HTML, CSS en vanilla JavaScript
- Afbeeldingen zijn gecomprimeerd naar WebP; het portret is 1100 px breed
- Lazy loading voor projectcovers buiten de eerste viewport

## Archief

De eerdere designsite met de naam **NooMaa®** staat in `archive/noomaa-studio-v1/`. Die is niet gekoppeld aan de nieuwe portfolio en kan veilig worden verwijderd als je hem niet meer nodig hebt.

De interne projectdocumentatie van Atelier NooMaa staat in `archive/private-docs/`. Deze map wordt via `.gitignore` en `.vercelignore` buiten de publicatie gehouden. Controleer dit altijd nog even als je een andere host gebruikt of bestanden handmatig uploadt.
