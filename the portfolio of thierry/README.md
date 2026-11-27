# Thierry Chatoorang — portfolio

Een eenvoudige persoonlijke portfolio: één pagina, HTML en CSS, geen JavaScript en geen build step.

## Lokaal bekijken

```powershell
php -S 127.0.0.1:8090
```

Open daarna <http://127.0.0.1:8090/>.

Je kunt `index.html` ook direct in de browser openen.

## Bestanden

```
index.html                         De portfolio
dark.html                          Redirect naar index.html (oude link)
assets/css/style.css               Alle styling
assets/files/CV-Thierry-Chatoorang.pdf
assets/img/                        Portret, projecten, favicon, OG-image
archive/                           Oude ontwerpen en cv's (niet publiceren)
README.md
```

## Cv

De downloadbare PDF staat op:

`assets/files/CV-Thierry-Chatoorang.pdf`

Dit is de pdf die je hebt aangeleverd. De titel is aangepast van **Horeca medewerker** naar **Software Developer** en de profielfoto is vervangen; de rest van de pdf is ongewijzigd. Het origineel staat in `archive/cv/Leeg cv.pdf`.

- in de header (`CV ↓`)
- naast de intro (`Download CV`)
- bij Contact (`Download PDF`)

Vervang je de pdf, houd dan dezelfde bestandsnaam aan. De linktekst `PDF · 2 pagina's` staat in `index.html` en kan mee veranderen.

Let op: de aangeleverde pdf bevat je adres en geboortedatum. Als je die niet openbaar wilt hebben, vervang de pdf dan door een versie zonder die gegevens, of haal de CV-link uit de site.

## Projecten aanpassen

De vijf projecten staan in `index.html` in de sectie `#werk`. Per project pas je aan:

- titel en jaar
- soort project
- beschrijving
- technieken
- links
- afbeelding in `assets/img/`

De volgorde is:

1. Atelier NooMaa
2. WeatherWatchers
3. CineTrack
4. Studio Lime 3.0
5. AI Code Reviewer

De WeatherWatchers-kaart gebruikt geen screenshot, maar een echt codefragment uit `MainActivity.kt`.

## Over, skills en contact

- De tijdlijn in `#over` bevat opleiding, werk en cursussen.
- `#skills` is een eenvoudige lijst; pas de regels aan in `index.html`.
- Contactgegevens staan in `#contact`: e-mail, telefoon, LinkedIn, GitHub, cv en locatie.

## Deployen

De site is volledig statisch. Je kunt hem op Vercel, Netlify, Cloudflare Pages of GitHub Pages zetten.

- **Vercel/Netlify:** importeer de map of repository, geen build command, output = root.
- **GitHub Pages:** kies `Deploy from a branch` → `main` → `/ (root)`.

`index.html` is de startpagina.

### Open Graph

De social preview gebruikt `assets/img/og-cover.jpg` (1200 × 630). Voor Twitter/X, WhatsApp en LinkedIn is een absolute URL nodig zodra de site live staat. Vervang in `index.html`:

```html
<meta property="og:image" content="https://jouw-domein.nl/assets/img/og-cover.jpg">
```

## Archief

In `archive/previous-design-2026-11/` staat het vorige, uitgebreidere ontwerp. In `archive/cv/` staat een kopie van de originele cv's.

Deze map is opgenomen in `.gitignore` en `.vercelignore`, zodat hij niet per ongeluk mee wordt gepubliceerd.
