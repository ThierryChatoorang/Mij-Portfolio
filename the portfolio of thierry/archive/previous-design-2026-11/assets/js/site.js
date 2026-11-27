/* =========================================================
   Thierry Chatoorang — portfolio
   Shared behaviour: i18n, menu, reveal, progress, cursor
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Translations ---------- */
  var I18N = {
    nl: {
      'meta.title': 'Thierry Chatoorang — Software Developer',
      'meta.description': 'Portfolio van Thierry Chatoorang, software development-student in Rotterdam. Bekijk projecten zoals Atelier NooMaa, CineTrack, Studio Lime 3.0 en AI Code Reviewer.',

      'skip': 'Ga naar de inhoud',
      'nav.aria': 'Hoofdnavigatie',
      'nav.work': 'Werk',
      'nav.about': 'Over mij',
      'nav.skills': 'Skills',
      'nav.contact': 'Contact',
      'nav.cv': 'CV',
      'nav.menuOpen': 'Menu openen',
      'nav.menuClose': 'Menu sluiten',
      'nav.menuLabel': 'Menu',
      'lang.aria': 'Taal wisselen',
      'design.switchToDark': 'Donkere editie',
      'design.switchToLight': 'Lichte editie',
      'design.shortDark': 'Donker',
      'design.shortLight': 'Licht',
      'design.note': 'Twee ontwerpen, één verhaal.',

      'hero.eyebrow': 'Software Development student · Rotterdam',
      'hero.availability': 'Open voor stage',
      'hero.title1': 'Ik bouw websites',
      'hero.title2': 'die kloppen.',
      'hero.lede': 'Ik ben Thierry Chatoorang, software development-student aan het Techniek College Rotterdam. Ik werk met HTML, CSS, JavaScript, PHP en MySQL — en ik zoek een stageplek waar ik écht aan producten kan bouwen.',
      'hero.cta1': 'Bekijk mijn werk',
      'hero.cta2': 'Stage aanvragen',
      'hero.cv': 'Download cv',
      'hero.roleLabel': 'Rol',
      'hero.roleValue': 'Software development student',
      'hero.locationLabel': 'Locatie',
      'hero.locationValue': 'Rotterdam, NL',
      'hero.focusLabel': 'Focus',
      'hero.focusValue': 'Front-end & PHP',
      'hero.portraitAlt': 'Portret van Thierry Chatoorang in Rotterdam',
      'hero.portraitCaption': 'Rotterdam · 2026',
      'hero.stamp': 'OPEN VOOR STAGE',
      'hero.scroll': 'Scroll om te ontdekken',

      'marquee.available': 'Beschikbaar voor stage',
      'marquee.build': 'Bouwen aan het web',
      'marquee.learn': 'Leren door te doen',

      'work.label': 'Geselecteerd werk',
      'dark.workTitle': 'Werk dat<br><em>blijft staan.</em>',
      'work.title': 'Vijf projecten.<br>Eén <em>manier van werken.</em>',
      'work.intro': 'Van een volledige webshop tot een Android-app en een AI-tool. Elk project leerde me iets nieuws over bouwen, testen en keuzes maken.',
      'work.flagship': 'Uitgelicht project',
      'work.count': '05 projecten',
      'work.private': 'Privérepository',
      'work.askDemo': 'Vraag naar een demo',
      'work.viewCode': 'Bekijk code',
      'work.viewLive': 'Bekijk live',
      'work.role': 'Rol',
      'work.year': 'Jaar',
      'work.stack': 'Stack',
      'work.status': 'Status',
      'work.more': 'Meer werk op GitHub',
      'work.moreNote': 'Daar staan ook mijn oefenprojecten en kleinere opdrachten.',

      'p1.category': 'Full-stack · E-commerce',
      'p1.year': '2026 — nu',
      'p1.role': 'Developer & projectleider',
      'p1.tagline': 'Eén modulaire bank, eindeloos veel opstellingen.',
      'p1.desc': 'Atelier NooMaa verkoopt één modulaire bank: Bank nr. 1. Ik bouw mee aan de complete klantreis — van homepage en configurator tot winkelmand, checkout en beheer. Klanten kiezen zitplaatsen, uiteinden, voetenbank, stof en kleur; de server berekent altijd opnieuw de prijs.',
      'p1.b1': 'Configurator met live prijsopbouw en deelbare URL',
      'p1.b2': 'React/TypeScript-frontend, Laravel & Filament-backend',
      'p1.b3': 'MySQL-database en Mollie iDEAL | Wero-testbetaling',
      'p1.b4': 'Nederlands en Engels, responsive en toegankelijk',
      'p1.status': 'In ontwikkeling · oplevering jan 2027',
      'p1.note': 'Ik laat de configurator en checkout graag live zien tijdens een gesprek.',
      'p1.alt': 'Screenshot van de Atelier NooMaa homepage met een modulaire bank',

      'p2.category': 'Android-app',
      'p2.year': '2026',
      'p2.role': 'Solo developer',
      'p2.desc': 'Een Android-weerapp met accountflow en live weerdata. Gebruikers loggen in, zoeken een stad en zien direct temperatuur, weeromschrijving, regen, wind en luchtvochtigheid. De app haalt data op via de OpenWeatherMap API en bewaart accounts lokaal.',
      'p2.b1': 'Login en registratie met SharedPreferences',
      'p2.b2': 'Live data via OpenWeatherMap en Volley',
      'p2.b3': 'Nederlandse weersomschrijvingen en metric units',
      'p2.b4': 'Foutafhandeling voor onbekende steden',
      'p2.status': 'Afgerond',
      'p2.alt': 'Impressie van de WeatherWatchers Android-app',

      'p3.category': 'Webapp · API',
      'p3.year': '2026',
      'p3.role': 'Solo developer',
      'p3.desc': 'Een persoonlijke film- en serielijst. Je zoekt titels via The Movie Database, zet ze op je watchlist en houdt de status bij: wil ik zien, mee bezig of gezien. Inclusief ratings, zoeken en een beveiligde login.',
      'p3.b1': 'Zoeken in films én series via de TMDB API',
      'p3.b2': 'Watchlist met status per titel',
      'p3.b3': 'PHP met OOP: MovieService en WatchlistRepository',
      'p3.b4': 'MySQL, PDO-prepared statements en sessie-login',
      'p3.status': 'Afgerond',
      'p3.alt': 'Screenshot van de CineTrack homepage',

      'p4.category': 'Creative front-end',
      'p4.year': '2026',
      'p4.role': 'Design & front-end',
      'p4.desc': 'De derde versie van een geanimeerde one-page site voor een creatief studio-concept. Groot typografisch beeld, organische vormen, scroll-reveals en een marquee — gebouwd met HTML, CSS en vanilla JavaScript, zonder framework.',
      'p4.b1': 'Art direction en implementatie',
      'p4.b2': 'Scroll- en hover-animaties met vanilla JS',
      'p4.b3': 'Responsive van 390 px tot desktop',
      'p4.b4': 'Live op Vercel',
      'p4.status': 'Live',
      'p4.alt': 'Screenshot van de Studio Lime 3.0 website',

      'p5.category': 'AI-tool',
      'p5.year': '2026',
      'p5.role': 'Solo developer',
      'p5.desc': 'Een webapp waarin je een codebestand uploadt en direct feedback krijgt van GPT-4. De tool signaleert bugs en security-issues, geeft performance-tips en best practices, en stuurt een verbeterde versie mee. Resultaten zijn te downloaden als JSON-rapport.',
      'p5.b1': 'Node.js, Express en EJS',
      'p5.b2': 'OpenAI GPT-4 API met gestructureerde prompts',
      'p5.b3': 'Uploadvalidatie met Multer',
      'p5.b4': 'Code-statistieken en downloadbaar rapport',
      'p5.status': 'Afgerond',
      'p5.alt': 'Screenshot van de AI Code Reviewer interface',

      'about.label': 'Over mij',
      'dark.aboutTitle': 'Van<br>Paramaribo<br>naar<br><em>Rotterdam.</em>',
      'about.title': 'Van Paramaribo naar Rotterdam.<br>Van eerste regel naar <em>hele applicaties.</em>',
      'about.lead': 'Ik ben Thierry. Ik leer door te bouwen — en ik bouw het liefst dingen die echt gebruikt worden.',
      'about.p1': 'Ik begon met HTML en CSS en groeide door naar JavaScript, PHP, OOP en MySQL. Inmiddels bouw ik complete applicaties: van een filmwatchlist met API tot een AI-tool die code analyseert.',
      'about.p2': 'Ik werk graag met een heldere structuur, kleine stappen en code die ik later zelf nog teruglees zonder te zuchten. Naast school werk ik parttime in de horeca — daar leer je snel schakelen en met mensen omgaan.',
      'about.quoteLabel': 'Mijn uitgangspunt',
      'about.quote': 'Goede code doet wat hij moet doen. Goede interfaces zorgen dat mensen dat ook snappen.',
      'about.portraitAlt': 'Thierry Chatoorang in Rotterdam',
      'about.portraitCaption': 'Rotterdam, winter 2026',
      'about.timelineLabel': 'Onderwijs & werk',
      'about.edu1Title': 'MBO Niveau 4 · Software Development',
      'about.edu1Meta': 'Techniek College Rotterdam · 2024 — heden',
      'about.edu1Desc': 'Focus op webdevelopment, OOP, databases en projectmatig werken.',
      'about.edu2Title': 'Algemene Middelbare School',
      'about.edu2Meta': 'Paramaribo, Suriname · 2022 — 2024',
      'about.edu2Desc': 'Scheikunde, natuurkunde, wiskunde, Engels en Nederlands.',
      'about.workTitle': 'Medewerker horeca (parttime)',
      'about.workMeta': 'Laurens Horeca · 2025 — heden',
      'about.workDesc': 'Naast mijn studie: samenwerken, prioriteren en blijven lachen onder druk.',
      'about.factLocationLabel': 'Nu',
      'about.factLocationValue': 'Rotterdam, Nederland',
      'about.factLanguagesLabel': 'Talen',
      'about.factLanguagesValue': 'Nederlands · Engels',
      'about.factOffscreenLabel': 'Buiten het scherm',
      'about.factOffscreenValue': 'Voetbal · basketbal · F1',
      'about.factStatusLabel': 'Status',
      'about.factStatusValue': 'Open voor stage',

      'skills.label': 'Toolkit',
      'dark.skillsTitle': 'Waar ik<br><em>mee bouw.</em>',
      'skills.title': 'Wat ik gebruik.<br>En wat ik nu <em>leer.</em>',
      'skills.intro': 'Geen percentages of badges — gewoon eerlijk waar ik dagelijks mee werk en waar ik beter in wil worden.',
      'skills.frontend': 'Front-end',
      'skills.backend': 'Back-end',
      'skills.tools': 'Tools',
      'skills.ai': 'AI & data',
      'skills.frontend1': 'HTML & CSS',
      'skills.frontend2': 'JavaScript',
      'skills.frontend3': 'Responsive design',
      'skills.frontend4': 'Toegankelijkheid (basis)',
      'skills.backend1': 'PHP',
      'skills.backend2': 'OOP',
      'skills.backend3': 'MySQL & PDO',
      'skills.backend4': 'REST API’s',
      'skills.tools1': 'Git & GitHub',
      'skills.tools2': 'VS Code',
      'skills.tools3': 'Composer & npm',
      'skills.tools4': 'Vercel',
      'skills.ai1': 'OpenAI API',
      'skills.ai2': 'Node.js & Express',
      'skills.ai3': 'Prompting',
      'skills.ai4': 'Code-analyse',
      'skills.learning': 'Nu aan het leren',
      'skills.learningText': 'Python, Laravel, Filament en TypeScript. Ik leer het liefst door een echt project te bouwen.',
      'skills.soft': 'Samenwerken',
      'skills.softText': 'Communicatief, nieuwsgierig, teamgericht en niet bang om initiatief te nemen.',

      'contact.label': 'Contact',
      'dark.contactTitle': 'Laten we<br><em>praten.</em>',
      'contact.title': 'Laten we<br><em>iets bouwen.</em>',
      'contact.lede': 'Ik zoek een stageplek waar ik kan meebouwen aan echte producten. Heb je een plek, een project of gewoon een goede vraag? Mail me.',
      'contact.emailCta': 'Stuur een mail',
      'contact.availability': 'Beschikbaar voor stage · Rotterdam en omgeving',
      'contact.github': 'GitHub',
      'contact.linkedin': 'LinkedIn',
      'contact.phone': 'Telefoon · +31 6 16710854',
      'contact.cv': 'Download cv (PDF)',
      'contact.response': 'Meestal binnen twee werkdagen.',
      'contact.footerNote': 'Liever eerst even bellen? Dat kan ook.',

      'footer.tagline': 'Software developer in wording.',
      'footer.rights': 'Alle rechten voorbehouden.',
      'footer.built': 'Gebouwd met HTML, CSS en vanilla JavaScript.',
      'footer.backTop': 'Terug naar boven',
      'footer.location': 'Rotterdam, Nederland',
      'footer.switch': 'Bekijk de donkere editie',
      'footer.switchLight': 'Bekijk de lichte editie',
      'footer.timeLabel': 'Lokale tijd',
      'footer.designNote': 'Twee ontwerpen, één verhaal.'
    },

    en: {
      'meta.title': 'Thierry Chatoorang — Software Developer',
      'meta.description': 'Portfolio of Thierry Chatoorang, software development student in Rotterdam. Explore projects including Atelier NooMaa, CineTrack, Studio Lime 3.0 and AI Code Reviewer.',

      'skip': 'Skip to content',
      'nav.aria': 'Main navigation',
      'nav.work': 'Work',
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.contact': 'Contact',
      'nav.cv': 'CV',
      'nav.menuOpen': 'Open menu',
      'nav.menuClose': 'Close menu',
      'nav.menuLabel': 'Menu',
      'lang.aria': 'Switch language',
      'design.switchToDark': 'Dark edition',
      'design.switchToLight': 'Light edition',
      'design.shortDark': 'Dark',
      'design.shortLight': 'Light',
      'design.note': 'Two designs, one story.',

      'hero.eyebrow': 'Software Development student · Rotterdam',
      'hero.availability': 'Open for internship',
      'hero.title1': 'I build websites',
      'hero.title2': 'that hold up.',
      'hero.lede': 'I’m Thierry Chatoorang, a software development student at Techniek College Rotterdam. I work with HTML, CSS, JavaScript, PHP and MySQL — and I’m looking for an internship where I can build real products.',
      'hero.cta1': 'View my work',
      'hero.cta2': 'Internship enquiry',
      'hero.cv': 'Download CV',
      'hero.roleLabel': 'Role',
      'hero.roleValue': 'Software development student',
      'hero.locationLabel': 'Location',
      'hero.locationValue': 'Rotterdam, NL',
      'hero.focusLabel': 'Focus',
      'hero.focusValue': 'Front-end & PHP',
      'hero.portraitAlt': 'Portrait of Thierry Chatoorang in Rotterdam',
      'hero.portraitCaption': 'Rotterdam · 2026',
      'hero.stamp': 'OPEN FOR INTERNSHIP',
      'hero.scroll': 'Scroll to explore',

      'marquee.available': 'Available for internship',
      'marquee.build': 'Building for the web',
      'marquee.learn': 'Learning by doing',

      'work.label': 'Selected work',
      'dark.workTitle': 'Work that<br><em>holds up.</em>',
      'work.title': 'Five projects.<br>One <em>way of working.</em>',
      'work.intro': 'From a full webshop to an Android app and an AI tool. Every project taught me something new about building, testing and making choices.',
      'work.flagship': 'Flagship project',
      'work.count': '05 projects',
      'work.private': 'Private repository',
      'work.askDemo': 'Ask for a demo',
      'work.viewCode': 'View code',
      'work.viewLive': 'View live',
      'work.role': 'Role',
      'work.year': 'Year',
      'work.stack': 'Stack',
      'work.status': 'Status',
      'work.more': 'More work on GitHub',
      'work.moreNote': 'You’ll also find my practice projects and smaller assignments there.',

      'p1.category': 'Full-stack · E-commerce',
      'p1.year': '2026 — now',
      'p1.role': 'Developer & project lead',
      'p1.tagline': 'One modular sofa, endless configurations.',
      'p1.desc': 'Atelier NooMaa sells a single modular sofa: Bank no. 1. I’m helping build the entire customer journey — from homepage and configurator to cart, checkout and admin. Customers choose seats, ends, footstool, fabric and colour; the server always recalculates the price.',
      'p1.b1': 'Configurator with live pricing and a shareable URL',
      'p1.b2': 'React/TypeScript frontend, Laravel & Filament backend',
      'p1.b3': 'MySQL database and Mollie iDEAL | Wero test payment',
      'p1.b4': 'Dutch and English, responsive and accessible',
      'p1.status': 'In development · delivery Jan 2027',
      'p1.note': 'I’m happy to demo the configurator and checkout in person.',
      'p1.alt': 'Screenshot of the Atelier NooMaa homepage with a modular sofa',

      'p2.category': 'Android app',
      'p2.year': '2026',
      'p2.role': 'Solo developer',
      'p2.desc': 'An Android weather app with an account flow and live weather data. Users log in, search for a city and instantly see temperature, conditions, rain, wind and humidity. The app fetches data from the OpenWeatherMap API and stores accounts locally.',
      'p2.b1': 'Login and registration with SharedPreferences',
      'p2.b2': 'Live data via OpenWeatherMap and Volley',
      'p2.b3': 'Dutch weather descriptions and metric units',
      'p2.b4': 'Error handling for unknown cities',
      'p2.status': 'Completed',
      'p2.alt': 'Preview of the WeatherWatchers Android app',

      'p3.category': 'Web app · API',
      'p3.year': '2026',
      'p3.role': 'Solo developer',
      'p3.desc': 'A personal movie and series tracker. Search titles via The Movie Database, add them to your watchlist and track their status: want to watch, watching or watched. Includes ratings, search and a secure login.',
      'p3.b1': 'Search movies and series via the TMDB API',
      'p3.b2': 'Watchlist with a status for every title',
      'p3.b3': 'PHP with OOP: MovieService and WatchlistRepository',
      'p3.b4': 'MySQL, PDO prepared statements and session login',
      'p3.status': 'Completed',
      'p3.alt': 'Screenshot of the CineTrack homepage',

      'p4.category': 'Creative front-end',
      'p4.year': '2026',
      'p4.role': 'Design & front-end',
      'p4.desc': 'The third version of an animated one-page site for a creative studio concept. Bold typography, organic shapes, scroll reveals and a marquee — built with HTML, CSS and vanilla JavaScript, no framework.',
      'p4.b1': 'Art direction and implementation',
      'p4.b2': 'Scroll and hover animations with vanilla JS',
      'p4.b3': 'Responsive from 390 px to desktop',
      'p4.b4': 'Live on Vercel',
      'p4.status': 'Live',
      'p4.alt': 'Screenshot of the Studio Lime 3.0 website',

      'p5.category': 'AI tool',
      'p5.year': '2026',
      'p5.role': 'Solo developer',
      'p5.desc': 'A web app where you upload a code file and get instant feedback from GPT-4. The tool flags bugs and security issues, suggests performance improvements and best practices, and returns an improved version. Results can be downloaded as a JSON report.',
      'p5.b1': 'Node.js, Express and EJS',
      'p5.b2': 'OpenAI GPT-4 API with structured prompts',
      'p5.b3': 'Upload validation with Multer',
      'p5.b4': 'Code statistics and a downloadable report',
      'p5.status': 'Completed',
      'p5.alt': 'Screenshot of the AI Code Reviewer interface',

      'about.label': 'About me',
      'dark.aboutTitle': 'From<br>Paramaribo<br>to<br><em>Rotterdam.</em>',
      'about.title': 'From Paramaribo to Rotterdam.<br>From first line to <em>full applications.</em>',
      'about.lead': 'I’m Thierry. I learn by building — and I prefer building things that are actually used.',
      'about.p1': 'I started with HTML and CSS and grew into JavaScript, PHP, OOP and MySQL. These days I build complete applications: from a movie watchlist with an API to an AI tool that analyses code.',
      'about.p2': 'I like clear structure, small steps and code I can still read later without sighing. Alongside school I work part-time in hospitality — a great place to learn how to switch quickly and work with people.',
      'about.quoteLabel': 'My starting point',
      'about.quote': 'Good code does what it should. Good interfaces make sure people understand it too.',
      'about.portraitAlt': 'Thierry Chatoorang in Rotterdam',
      'about.portraitCaption': 'Rotterdam, winter 2026',
      'about.timelineLabel': 'Education & work',
      'about.edu1Title': 'Vocational degree · Software Development',
      'about.edu1Meta': 'Techniek College Rotterdam · 2024 — present',
      'about.edu1Desc': 'Focus on web development, OOP, databases and project-based work.',
      'about.edu2Title': 'Secondary school',
      'about.edu2Meta': 'Paramaribo, Suriname · 2022 — 2024',
      'about.edu2Desc': 'Chemistry, physics, mathematics, English and Dutch.',
      'about.workTitle': 'Hospitality team member (part-time)',
      'about.workMeta': 'Laurens Horeca · 2025 — present',
      'about.workDesc': 'Alongside my studies: collaborating, prioritising and keeping a smile under pressure.',
      'about.factLocationLabel': 'Now',
      'about.factLocationValue': 'Rotterdam, Netherlands',
      'about.factLanguagesLabel': 'Languages',
      'about.factLanguagesValue': 'Dutch · English',
      'about.factOffscreenLabel': 'Off screen',
      'about.factOffscreenValue': 'Football · basketball · F1',
      'about.factStatusLabel': 'Status',
      'about.factStatusValue': 'Open for internship',

      'skills.label': 'Toolkit',
      'dark.skillsTitle': 'What I<br><em>build with.</em>',
      'skills.title': 'What I use.<br>And what I’m <em>learning.</em>',
      'skills.intro': 'No percentages or badges — just an honest overview of what I use daily and what I want to get better at.',
      'skills.frontend': 'Front-end',
      'skills.backend': 'Back-end',
      'skills.tools': 'Tools',
      'skills.ai': 'AI & data',
      'skills.frontend1': 'HTML & CSS',
      'skills.frontend2': 'JavaScript',
      'skills.frontend3': 'Responsive design',
      'skills.frontend4': 'Accessibility (basics)',
      'skills.backend1': 'PHP',
      'skills.backend2': 'OOP',
      'skills.backend3': 'MySQL & PDO',
      'skills.backend4': 'REST APIs',
      'skills.tools1': 'Git & GitHub',
      'skills.tools2': 'VS Code',
      'skills.tools3': 'Composer & npm',
      'skills.tools4': 'Vercel',
      'skills.ai1': 'OpenAI API',
      'skills.ai2': 'Node.js & Express',
      'skills.ai3': 'Prompting',
      'skills.ai4': 'Code analysis',
      'skills.learning': 'Currently learning',
      'skills.learningText': 'Python, Laravel, Filament and TypeScript. I learn best by building a real project.',
      'skills.soft': 'Working together',
      'skills.softText': 'Communicative, curious, team-oriented and not afraid to take initiative.',

      'contact.label': 'Contact',
      'dark.contactTitle': 'Let’s<br><em>talk.</em>',
      'contact.title': 'Let’s build<br><em>something.</em>',
      'contact.lede': 'I’m looking for an internship where I can help build real products. Have a spot, a project or just a good question? Email me.',
      'contact.emailCta': 'Send an email',
      'contact.availability': 'Available for internship · Rotterdam area',
      'contact.github': 'GitHub',
      'contact.linkedin': 'LinkedIn',
      'contact.phone': 'Phone · +31 6 16710854',
      'contact.cv': 'Download CV (PDF)',
      'contact.response': 'Usually within two working days.',
      'contact.footerNote': 'Prefer a quick call first? That works too.',

      'footer.tagline': 'Software developer in the making.',
      'footer.rights': 'All rights reserved.',
      'footer.built': 'Built with HTML, CSS and vanilla JavaScript.',
      'footer.backTop': 'Back to top',
      'footer.location': 'Rotterdam, Netherlands',
      'footer.switch': 'View the dark edition',
      'footer.switchLight': 'View the light edition',
      'footer.timeLabel': 'Local time',
      'footer.designNote': 'Two designs, one story.'
    }
  };

  var currentLang = 'nl';

  /* ---------- Helpers ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function safeStorageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeStorageSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* ignore */ }
  }

  /* ---------- Language ---------- */
  function applyLanguage(lang, persist) {
    if (!I18N[lang]) lang = 'nl';
    currentLang = lang;
    var dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);

    $$('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] != null) el.textContent = dict[key];
    });

    $$('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (dict[key] != null) el.innerHTML = dict[key];
    });

    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(',').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length < 2) return;
        var attr = parts[0].trim();
        var key = parts[1].trim();
        if (dict[key] != null) el.setAttribute(attr, dict[key]);
      });
    });

    if (dict['meta.title']) document.title = dict['meta.title'];
    var desc = $('meta[name="description"]');
    if (desc && dict['meta.description']) desc.setAttribute('content', dict['meta.description']);

    $$('[data-set-lang]').forEach(function (btn) {
      var active = btn.getAttribute('data-set-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (persist) safeStorageSet('tc-lang', lang);
    updateClock();
  }

  $$('[data-set-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLanguage(btn.getAttribute('data-set-lang'), true);
    });
  });

  var savedLang = safeStorageGet('tc-lang');
  if (savedLang && I18N[savedLang]) applyLanguage(savedLang, false);

  /* ---------- Clock ---------- */
  function updateClock() {
    var nodes = $$('[data-clock]');
    if (!nodes.length) return;
    var locale = currentLang === 'en' ? 'en-GB' : 'nl-NL';
    var time = '--:--';
    try {
      time = new Intl.DateTimeFormat(locale, {
        hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Europe/Amsterdam'
      }).format(new Date());
    } catch (e) { /* ignore */ }
    nodes.forEach(function (node) { node.textContent = time; });
  }
  updateClock();
  setInterval(updateClock, 30000);

  /* ---------- Year ---------- */
  $$('[data-year]').forEach(function (node) { node.textContent = new Date().getFullYear(); });

  /* ---------- Scroll progress + header ---------- */
  var progress = $('[data-progress]');
  var header = $('[data-header]');
  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) {
      var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progress.style.transform = 'scaleX(' + ratio + ')';
    }
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealItems = $$('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    document.documentElement.classList.add('reveal-ready');
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Mobile menu ---------- */
  var menu = $('[data-menu]');
  var menuToggle = $('[data-menu-toggle]');
  var lastFocused = null;
  function setMenu(open) {
    if (!menu || !menuToggle) return;
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) {
      menu.removeAttribute('inert');
    } else {
      menu.setAttribute('inert', '');
    }
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? I18N[currentLang]['nav.menuClose'] : I18N[currentLang]['nav.menuOpen']);
    document.body.classList.toggle('menu-open', open);
    if (open) {
      lastFocused = document.activeElement;
      var first = menu.querySelector('a, button');
      if (first) first.focus();
    } else if (lastFocused) {
      lastFocused.focus();
      lastFocused = null;
    }
  }
  if (menuToggle && menu) {
    menuToggle.addEventListener('click', function () {
      setMenu(!menu.classList.contains('is-open'));
    });
    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (event) {
      if (!menu.classList.contains('is-open')) return;
      if (event.key === 'Escape') {
        setMenu(false);
        return;
      }
      if (event.key !== 'Tab') return;
      var focusables = [menuToggle].concat($$('a[href], button:not([disabled])', menu));
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
    // reset label when language changes
    document.addEventListener('tc:language', function () {
      var open = menu.classList.contains('is-open');
      menuToggle.setAttribute('aria-label', I18N[currentLang][open ? 'nav.menuClose' : 'nav.menuOpen']);
    });
  }

  /* ---------- Active nav ---------- */
  var sections = $$('main section[id]');
  var navLinks = $$('[data-nav]');
  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          var active = link.getAttribute('data-nav') === entry.target.id;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    sections.forEach(function (section) { navObserver.observe(section); });
  }

  /* ---------- Dark edition: spotlight cards ---------- */
  $$('[data-spotlight]').forEach(function (card) {
    card.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'touch') return;
      var rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((event.clientX - rect.left) / rect.width * 100).toFixed(2) + '%');
      card.style.setProperty('--my', ((event.clientY - rect.top) / rect.height * 100).toFixed(2) + '%');
    });
  });

  /* ---------- Dark edition: cursor ring ---------- */
  var ring = $('[data-cursor-ring]');
  var dot = $('[data-cursor-dot]');
  if (ring && dot && window.matchMedia('(pointer: fine)').matches && !reduceMotion) {
    var ringX = 0, ringY = 0, targetX = 0, targetY = 0, rafId = null;
    document.addEventListener('pointermove', function (event) {
      targetX = event.clientX;
      targetY = event.clientY;
      dot.classList.add('is-active');
      ring.classList.add('is-active');
      dot.style.transform = 'translate3d(' + targetX + 'px, ' + targetY + 'px, 0) translate(-50%, -50%)';
      if (!rafId) rafId = requestAnimationFrame(tickCursor);
    });
    function tickCursor() {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      ring.style.transform = 'translate3d(' + ringX + 'px, ' + ringY + 'px, 0) translate(-50%, -50%)';
      if (Math.abs(targetX - ringX) > 0.4 || Math.abs(targetY - ringY) > 0.4) {
        rafId = requestAnimationFrame(tickCursor);
      } else {
        rafId = null;
      }
    }
    $$('a, button, [data-cursor]').forEach(function (el) {
      el.addEventListener('pointerenter', function () {
        ring.classList.add('is-hover');
        var label = el.getAttribute('data-cursor');
        if (label) {
          ring.setAttribute('data-label', label);
          ring.classList.add('has-label');
        }
      });
      el.addEventListener('pointerleave', function () {
        ring.classList.remove('is-hover', 'has-label');
        ring.removeAttribute('data-label');
      });
    });
  }

  /* ---------- Hero parallax (subtle) ---------- */
  var parallax = $$('[data-parallax]');
  if (parallax.length && !reduceMotion) {
    var pTick = false;
    window.addEventListener('scroll', function () {
      if (pTick) return;
      pTick = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        parallax.forEach(function (el) {
          var speed = parseFloat(el.getAttribute('data-parallax')) || 0.06;
          if (y < window.innerHeight * 1.4) {
            el.style.transform = 'translate3d(0,' + (y * speed).toFixed(2) + 'px,0)';
          }
        });
        pTick = false;
      });
    }, { passive: true });
  }

  /* ---------- Dispatch for menu label refresh ---------- */
  var originalApply = applyLanguage;
  applyLanguage = function (lang, persist) {
    originalApply(lang, persist);
    document.dispatchEvent(new CustomEvent('tc:language'));
  };
  if (savedLang && I18N[savedLang]) applyLanguage(savedLang, false);

  /* ---------- Page ready ---------- */
  document.documentElement.classList.add('is-ready');
})();
