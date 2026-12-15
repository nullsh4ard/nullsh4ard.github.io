/**
 * Bilingual dictionary (SK / EN) and runtime translator for NullShard.
 */

const STORAGE_KEY = "nullshard_lang";

export const TRANSLATIONS = {
  sk: {
    "nav.home": "Domov",
    "nav.projects": "Projekty",
    "nav.ideas": "Návrhy",
    "nav.contact": "Kontakt",
    "nav.githubAria": "GitHub profil nullsh4ard",
    "nav.menuAria": "Otvoriť navigáciu",

    "hero.eyebrow": "OPEN-SOURCE • ZADARMO • BEZ TRACKINGU",
    "hero.title": "Ostrý softvér. <span class=\"text-shard-gradient\">Nulové nezmysly.</span>",
    "hero.desc": "Tvorím bezplatné, súkromie rešpektujúce webové a desktopové nástroje bez predplatného, reklám a zbytočného balastu. Pozri si projekty, navrhni ďalšiu free appku alebo pomôž vylepšiť tie súčasné.",
    "hero.ctaProjects": "Preskúmať projekty",
    "hero.ctaIdeas": "Navrhnúť projekt",
    "hero.stat1Val": "100% Free",
    "hero.stat1Label": "Žiadne paywally ani vodoznaky",
    "hero.stat2Val": "On-Device / E2EE",
    "hero.stat2Label": "Dáta zostávajú u teba",
    "hero.stat3Val": "Open Source",
    "hero.stat3Label": "Kód dostupný na GitHube",
    "hero.badgeTop": "RUST • TS • WEBGPU",
    "hero.badgeBottom": "nullsh4ard.github.io",

    "homeProjects.eyebrow": "AKTUÁLNA TVORBA",
    "homeProjects.title": "Vydané projekty",
    "homeProjects.lead": "Každý nástroj rieši reálny problém lokálne a zadarmo. Otvor si detailný popis so screenshotmi a postupom, alebo skoč rovno do aplikácie či zdrojového kódu.",
    "homeProjects.allBtn": "Všetky projekty & screenshoty",
    "homeProjects.readMore": "Ako to funguje & screenshoty",
    "homeProjects.openLive": "Otvoriť appku",
    "homeProjects.github": "GitHub Repo",
    "homeProjects.moreBannerTitle": "Chceš vidieť kompletné screenshoty, architektúru a návod krok za krokom?",
    "homeProjects.moreBannerSub": "Na samostatnej stránke projektov nájdeš celú galériu a rozpis fungovania pre NullBG aj ShardLock.",

    "nullbg.tag": "AI WEB APP",
    "nullbg.summary": "Bezplatný AI nástroj na odstránenie pozadia z fotiek priamo v tvojom prehliadači cez WebGPU / WebAssembly. Žiadne nahrávanie na server, plné rozlíšenie a štetec na doladenie.",

    "shardlock.tag": "WINDOWS + E2EE PWA",
    "shardlock.summary": "Odolná rodičovská kontrola a správa času pri obrazovke pre Windows v Ruste a Tauri v2. Sleduje médiá, blokuje appky aj weby a ponúka zero-knowledge diaľkové ovládanie z mobilu.",

    "ideas.eyebrow": "SPOLUPRÁCA & NÁPADY",
    "ideas.title": "Čo mám spraviť ďalšie zadarmo?",
    "ideas.lead": "Chýba ti nejaká užitočná free aplikácia alebo chceš vylepšiť NullBG či ShardLock? Napíš mi návrh — môžeš ho jedným klikom otvoriť ako GitHub Issue alebo poslať priamo na môj e-mail.",
    "ideas.sparkHeading": "Rýchla inšpirácia (klikni pre predvyplnenie)",
    "ideas.sparkDesc": "Nevieš odkiaľ začať? Klikni na niektorý nápad a uprav ho podľa seba.",
    "ideas.spark1Title": "Lokálny kompresor videa / PDF v prehliadači",
    "ideas.spark1Desc": "Zmenšenie súborov cez WebAssembly bez limitov veľkosti a uploadu na cudzie weby.",
    "ideas.spark2Title": "Vylepšenie pre NullBG: AI Upscaler / Enhancer",
    "ideas.spark2Desc": "Zostrenie a zväčšenie portrétov či produktových fotiek hneď po odstránení pozadia.",
    "ideas.spark3Title": "Vylepšenie pre ShardLock: Týždenné štatistiky",
    "ideas.spark3Desc": "Prehľadné grafy stráveného času podľa aplikácií za posledných 7 dní v mobile.",
    "ideas.directNote": "Radšej píšeš klasicky? Pošli správu priamo na <a href=\"mailto:nullsh4rd@gmail.com\">nullsh4rd@gmail.com</a>.",

    "ideas.catLabel": "Typ návrhu",
    "ideas.catNewApp": "Nový free projekt",
    "ideas.catNullbg": "Vylepšiť NullBG",
    "ideas.catShardlock": "Vylepšiť ShardLock",
    "ideas.catFeedback": "Spätná väzba / Bug",
    "ideas.platLabel": "Cieľová platforma",
    "ideas.platWeb": "Web / Prehliadač",
    "ideas.platWindows": "Windows",
    "ideas.platMobile": "Mobil / PWA",
    "ideas.platCli": "CLI / Skript",
    "ideas.platAny": "Je mi to jedno",
    "ideas.titleLabel": "Názov nápadu alebo vylepšenia",
    "ideas.titlePh": "napr. Lokálny PDF spájač bez reklám alebo tmavý režim pre...",
    "ideas.descLabel": "O čo ide a ako by to malo fungovať?",
    "ideas.descPh": "Popíš problém, ktorý by to malo vyriešiť, alebo funkciu, ktorá ti v apke chýba...",
    "ideas.authorLabel": "Tvoje meno / prezývka (voliteľné)",
    "ideas.authorPh": "napr. Peter alebo @nick",
    "ideas.contactLabel": "Kontakt na teba (voliteľné)",
    "ideas.contactPh": "E-mail alebo Discord / TikTok",
    "ideas.errMissing": "Prosím vyplň aspoň názov a krátky popis návrhu.",
    "ideas.btnGithub": "Otvoriť ako GitHub Issue",
    "ideas.btnEmail": "Poslať na nullsh4rd@gmail.com",
    "ideas.btnGmail": "Otvoriť v Gmaili",
    "ideas.btnCopy": "Kopírovať text návrhu",
    "ideas.hint": "Stránka beží čisto staticky na GitHub Pages bez zberu dát — po kliknutí sa otvorí predvyplnený GitHub Issue alebo tvoj e-mailový klient.",

    "contact.eyebrow": "SOCIALS & KONTAKT",
    "contact.title": "Spojme sa",
    "contact.lead": "Sleduj vývoj noviniek, krátke ukážky na TikToku alebo mi napíš priamo na e-mail ohľadom projektov, nápadov či spolupráce.",
    "contact.githubDesc": "Všetky repozitáre, zdrojové kódy, releasy a issue tracker na jednom mieste.",
    "contact.githubBtn": "Otvoriť GitHub",
    "contact.tiktokDesc": "Krátke ukážky appiek, devlogy a zákulisie nových projektov.",
    "contact.tiktokBtn": "Sledovať na TikToku",
    "contact.emailDesc": "Pošli mi návrh na nový projekt, bug report alebo správu priamo do schránky.",
    "contact.emailBtn": "Napísať e-mail",
    "contact.gmailBtn": "Gmail Web",
    "contact.copyEmail": "Kopírovať adresu",

    "footer.copy": "© 2026 NullShard (nullsh4ard). Všetky práva vyhradené.",
    "footer.legal": "Kód a dizajn stránky sú chránené autorským právom — kopírovanie a ďalšie šírenie bez súhlasu je zakázané.",
    "footer.licenseLink": "Licencia (All Rights Reserved)",

    "toast.copiedProposal": "Návrh skopírovaný do schránky.",
    "toast.copiedEmail": "E-mail nullsh4rd@gmail.com skopírovaný.",
    "toast.prefilledSpark": "Nápad predvyplnený — uprav ho a pošli.",

    // Dedicated Projects Page
    "projectsPage.eyebrow": "KOMPLETNÝ PREHĽAD",
    "projectsPage.title": "Projekty, funkcie & <span class=\"text-shard-gradient\">screenshoty</span>",
    "projectsPage.lead": "Detailný pohľad na to, čo každá aplikácia robí, ako funguje pod kapotou a priame odkazy na vyskúšanie alebo stiahnutie kódu.",
    "projectsPage.jumpSuggest": "+ Navrhnúť ďalší",
    "projectsPage.zoomHint": "Klikni pre zväčšenie",
    "projectsPage.close": "Zavrieť",

    "nullbg.dossierBadge": "01 // WEBOVÁ AI APLIKÁCIA",
    "nullbg.dossierTagline": "Odstránenie pozadia z fotiek pomocou umelej inteligencie 100% lokálne v prehliadači. Bez vodoznakov, bez kreditov, v plnom HD.",
    "nullbg.aboutTitle": "O čom je NullBG",
    "nullbg.aboutP1": "Bežné online odstraňovače pozadia nahrávajú tvoje fotky na cudzie servery, znižujú rozlíšenie zadarmo a pýtajú mesačné predplatné za plnú kvalitu. NullBG robí presný opak: celý neurónový model stiahne priamo do tvojho prehliadača.",
    "nullbg.aboutP2": "Všetko prebieha na tvojej grafickej karte cez WebGPU (alebo cez WebAssembly na CPU). Po prvom načítaní si vieš hromadne upraviť ľubovoľné množstvo fotiek a exportovať ich do PNG, WebP, JPEG alebo jedného ZIP balíka.",
    "nullbg.hl1": "Split Compare posuvník (pred / po v reálnom čase)",
    "nullbg.hl2": "Magic Refine štetec (Vymazať / Obnoviť + Undo / Redo história)",
    "nullbg.hl3": "Výmena pozadia: priehľadné, farba, gradient, rozmazanie alebo vlastný obrázok",
    "nullbg.hl4": "Auto-Crop okrajov, vrhanie tieňa a hromadný ZIP export + SK/EN rozhranie",
    "nullbg.howTitle": "Ako to funguje krok za krokom",
    "nullbg.s1Title": "Vložíš fotku alebo celý batch",
    "nullbg.s1Desc": "Pretiahneš obrázky, vložíš ich cez Ctrl+V zo schránky alebo zadáš URL adresu.",
    "nullbg.s2Title": "Prehliadač načíta lokálny ONNX model",
    "nullbg.s2Desc": "Pri prvom spustení sa uloží ISNet model (~40 MB) do cache prehliadača — žiadna fotka sa nikam neodosiela.",
    "nullbg.s3Title": "WebGPU / WASM segmentácia na zariadení",
    "nullbg.s3Desc": "Model presne oddelí objekt od pozadia priamo na tvojom hardvéri za pár sekúnd.",
    "nullbg.s4Title": "Doloadíš v editore a stiahneš zadarmo",
    "nullbg.s4Desc": "Opravíš detaily štetcom, vyberieš pozadie a exportuješ plné rozlíšenie alebo ZIP.",
    "nullbg.thumb1Title": "Živá aplikácia NullBG",
    "nullbg.thumb1Sub": "Dropzóna, ukážkové fotky a prepínač SK/EN",
    "nullbg.thumb2Title": "Split Compare ukážka",
    "nullbg.thumb2Sub": "Porovnanie originálu a priehľadného výrezu",

    "shardlock.dossierBadge": "02 // WINDOWS SYSTÉM + E2EE MOBILNÉ OVLÁDANIE",
    "shardlock.dossierTagline": "Odolná rodičovská kontrola a správa času pre Windows v Ruste a Tauri v2 — bez účtov, s end-to-end šifrovaným ovládaním z mobilu.",
    "shardlock.btnRemote": "Otvoriť Remote Web App",
    "shardlock.btnDownload": "Stiahnuť Windows v0.2.2",
    "shardlock.aboutTitle": "O čom je ShardLock",
    "shardlock.aboutP1": "ShardLock je navrhnutý tak, aby ho nešlo jednoducho obísť zmenou systémových hodín alebo vypnutím procesu. Beží ako Windows služba s watchdogom a sleduje len reálne aktívne používanie mimo plochy.",
    "shardlock.aboutP2": "Rodič môže limity spravovať buď priamo z lokálneho web dashboardu na domácej Wi-Fi, alebo z mobilu odkiaľkoľvek na svete cez zero-knowledge PWA — bez registrácie a bez toho, aby server videl akékoľvek heslá či dáta.",
    "shardlock.hl1": "Media-aware tracking: pauza po 60s nečinnosti, pokiaľ nebeží WASAPI zvuk alebo fullscreen video",
    "shardlock.hl2": "Blokovanie appiek podľa cesty, názvu, SHA-256 hashu a PE metadát + blokovanie webov",
    "shardlock.hl3": "Izolovaná uzamykacia obrazovka s tlačidlom „Požiadať o viac času“ a Argon2id PINom",
    "shardlock.hl4": "End-to-End šifrovanie AES-256-GCM cez Cloudflare Durable Objects (párovací kód len v #hash URL)",
    "shardlock.howTitle": "Ako to funguje krok za krokom",
    "shardlock.s1Title": "Windows služba + Watchdog + Monotonický čas",
    "shardlock.s1Desc": "Slepuje reálny čas používania a odoláva pretáčaniu systémových hodín aj ukončeniu procesu.",
    "shardlock.s2Title": "Vynútenie limitov a izolovaný Lock Screen",
    "shardlock.s2Desc": "Po vyčerpaní limitu alebo večierke zamkne plochu a dovolí poslať žiadosť o predĺženie.",
    "shardlock.s3Title": "Lokálny Parent Web Dashboard",
    "shardlock.s3Desc": "Na Wi-Fi stačí otvoriť dashboard chránený PINom (Argon2id + rate limiting po 5 pokusoch).",
    "shardlock.s4Title": "QR spárovanie & Zero-Knowledge E2EE",
    "shardlock.s4Desc": "Oskenuješ QR kód z aplikácie a ovládaš PC z mobilu — relay vidí len zašifrované obálky.",
    "shardlock.thumb1Title": "ShardLock Cloud / Remote PWA",
    "shardlock.thumb1Sub": "Zero-knowledge mobilné a webové ovládanie",
    "shardlock.thumb2Title": "Lokálny Parent Dashboard",
    "shardlock.thumb2Sub": "PIN brána (Argon2id) pre správu na lokálnej sieti",
    "shardlock.archLabel": "ZERO-KNOWLEDGE E2EE TOKY DÁT",
    "shardlock.archN1": "Windows Služba",
    "shardlock.archN1Sub": "Rust + Tauri v2",
    "shardlock.archN2": "Slepý Relay",
    "shardlock.archN2Sub": "AES-256-GCM len obálky",
    "shardlock.archN3": "Mobilná PWA",
    "shardlock.archN3Sub": "Web Crypto + QR #hash",

    "nextProject.eyebrow": "PROJEKT 03 // TVOJ NÁPAD",
    "nextProject.title": "Ďalší nástroj môže vzniknúť podľa teba",
    "nextProject.desc": "Máš nápad na užitočnú free appku alebo funkciu, ktorá ti chýba? Daj mi vedieť cez formulár návrhov alebo e-mail.",
    "nextProject.btnForm": "Navrhnúť projekt",

    "notfound.title": "Tento shard neexistuje",
    "notfound.desc": "Adresa, ktorú hľadáš, bola presunutá alebo vôbec nevznikla. Vráť sa na hlavnú stránku alebo si pozri projekty.",
    "notfound.home": "Späť domov",
    "notfound.projects": "Pozrieť projekty"
  },
  en: {
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.ideas": "Ideas",
    "nav.contact": "Contact",
    "nav.githubAria": "GitHub profile nullsh4ard",
    "nav.menuAria": "Toggle navigation menu",

    "hero.eyebrow": "OPEN-SOURCE • FREE • ZERO TRACKING",
    "hero.title": "Sharp software. <span class=\"text-shard-gradient\">Zero bloat.</span>",
    "hero.desc": "I build free, privacy-first web and desktop tools with no subscriptions, no ads, and no telemetry. Explore what is live, suggest the next free app to build, or pitch improvements.",
    "hero.ctaProjects": "Explore Projects",
    "hero.ctaIdeas": "Suggest a Project",
    "hero.stat1Val": "100% Free",
    "hero.stat1Label": "No paywalls or watermarks",
    "hero.stat2Val": "On-Device / E2EE",
    "hero.stat2Label": "Your data stays yours",
    "hero.stat3Val": "Open Source",
    "hero.stat3Label": "Public code on GitHub",
    "hero.badgeTop": "RUST • TS • WEBGPU",
    "hero.badgeBottom": "nullsh4ard.github.io",

    "homeProjects.eyebrow": "SHIPPED WORK",
    "homeProjects.title": "Featured Projects",
    "homeProjects.lead": "Every tool solves a real problem locally and for free. Read the full breakdown with screenshots and how it works, or jump straight to the live app and repository.",
    "homeProjects.allBtn": "All Projects & Screenshots",
    "homeProjects.readMore": "How it works & screenshots",
    "homeProjects.openLive": "Open Live App",
    "homeProjects.github": "GitHub Repo",
    "homeProjects.moreBannerTitle": "Want full screenshots, architecture details, and step-by-step breakdowns?",
    "homeProjects.moreBannerSub": "Visit the dedicated Projects page for the complete interactive gallery of NullBG and ShardLock.",

    "nullbg.tag": "AI WEB APP",
    "nullbg.summary": "Free AI background remover running 100% locally in your browser via WebGPU / WebAssembly. Zero server uploads, full-HD exports, and a built-in refine brush studio.",

    "shardlock.tag": "WINDOWS + E2EE PWA",
    "shardlock.summary": "Tamper-resistant Windows parental control and screen-time engine built with Rust and Tauri v2. Features media-aware tracking, app/DNS blocking, and zero-knowledge mobile remote control.",

    "ideas.eyebrow": "IDEAS & FEEDBACK",
    "ideas.title": "What should I build free next?",
    "ideas.lead": "Missing a useful free utility or have a feature idea for NullBG or ShardLock? Write a proposal below — send it in one click as a pre-filled GitHub Issue or straight to my email.",
    "ideas.sparkHeading": "Quick Sparks (click to pre-fill)",
    "ideas.sparkDesc": "Need inspiration? Click any card below to load a starter idea and customize it.",
    "ideas.spark1Title": "Local Video / PDF Compressor in Browser",
    "ideas.spark1Desc": "Shrink files via WebAssembly with zero file-size paywalls or server uploads.",
    "ideas.spark2Title": "NullBG Upgrade: On-Device AI Upscaler",
    "ideas.spark2Desc": "Sharpen and upscale portraits or product shots right after background removal.",
    "ideas.spark3Title": "ShardLock Upgrade: 7-Day Usage Charts",
    "ideas.spark3Desc": "Visual breakdown of screen time per application over the last week on mobile.",
    "ideas.directNote": "Prefer direct email? Reach out anytime at <a href=\"mailto:nullsh4rd@gmail.com\">nullsh4rd@gmail.com</a>.",

    "ideas.catLabel": "Proposal Type",
    "ideas.catNewApp": "New Free App",
    "ideas.catNullbg": "Improve NullBG",
    "ideas.catShardlock": "Improve ShardLock",
    "ideas.catFeedback": "Bug / General Feedback",
    "ideas.platLabel": "Target Platform",
    "ideas.platWeb": "Web / Browser",
    "ideas.platWindows": "Windows",
    "ideas.platMobile": "Mobile / PWA",
    "ideas.platCli": "CLI / Script",
    "ideas.platAny": "Any Platform",
    "ideas.titleLabel": "Idea or Improvement Title",
    "ideas.titlePh": "e.g. Ad-free local PDF merger or dark mode enhancement...",
    "ideas.descLabel": "What is it and how should it work?",
    "ideas.descPh": "Describe the problem it should solve or the feature you would love to see...",
    "ideas.authorLabel": "Your Name / Handle (optional)",
    "ideas.authorPh": "e.g. Alex or @handle",
    "ideas.contactLabel": "Reply Contact (optional)",
    "ideas.contactPh": "Email, Discord, or TikTok",
    "ideas.errMissing": "Please enter at least a title and a short description for your proposal.",
    "ideas.btnGithub": "Open Pre-filled GitHub Issue",
    "ideas.btnEmail": "Send to nullsh4rd@gmail.com",
    "ideas.btnGmail": "Open in Gmail Web",
    "ideas.btnCopy": "Copy Proposal Text",
    "ideas.hint": "This site runs 100% statically on GitHub Pages with zero tracking — clicking sends you straight to a pre-filled GitHub Issue or your email client.",

    "contact.eyebrow": "SOCIALS & CONTACT",
    "contact.title": "Connect with NullShard",
    "contact.lead": "Follow builds and source code on GitHub, catch short clips on TikTok, or email me directly with project ideas.",
    "contact.githubDesc": "Browse every repository, release binary, commit history, and issue tracker.",
    "contact.githubBtn": "Open GitHub",
    "contact.tiktokDesc": "Short app demos, devlogs, and previews of upcoming free tools.",
    "contact.tiktokBtn": "Follow on TikTok",
    "contact.emailDesc": "Send new free app proposals, feedback, or questions straight to my inbox.",
    "contact.emailBtn": "Send Email",
    "contact.gmailBtn": "Gmail Web",
    "contact.copyEmail": "Copy Address",

    "footer.copy": "© 2026 NullShard (nullsh4ard). All rights reserved.",
    "footer.legal": "Website code & design are copyright protected — unauthorized copying or redistribution is prohibited.",
    "footer.licenseLink": "License (All Rights Reserved)",

    "toast.copiedProposal": "Proposal copied to clipboard.",
    "toast.copiedEmail": "Email nullsh4rd@gmail.com copied.",
    "toast.prefilledSpark": "Starter idea loaded — tweak and send it.",

    // Dedicated Projects Page
    "projectsPage.eyebrow": "DEEP DIVE",
    "projectsPage.title": "Projects, Architecture & <span class=\"text-shard-gradient\">Screenshots</span>",
    "projectsPage.lead": "Read what each project does, inspect how it works under the hood, browse real screenshots, and launch the live app or repository.",
    "projectsPage.jumpSuggest": "+ Suggest Next Project",
    "projectsPage.zoomHint": "Click to zoom",
    "projectsPage.close": "Close",

    "nullbg.dossierBadge": "01 // CLIENT-SIDE AI WEB APP",
    "nullbg.dossierTagline": "Free, open-source AI background removal running 100% locally in your browser. Zero uploads, zero watermarks, full-HD exports.",
    "nullbg.aboutTitle": "What NullBG Is",
    "nullbg.aboutP1": "Most online background removers upload your photos to remote servers, cap free downloads to tiny thumbnails, and gate full resolution behind subscriptions. NullBG flips that model by running the segmentation neural network directly in your browser.",
    "nullbg.aboutP2": "Inference runs on your GPU via WebGPU (with automatic WebAssembly CPU fallback). Once loaded, you can batch-process unlimited photos and export transparent PNG, WebP, JPEG, or a single ZIP archive.",
    "nullbg.hl1": "Interactive Split Compare Slider (Original vs. Cutout)",
    "nullbg.hl2": "Magic Refine Brush (Erase / Restore) with Undo / Redo history",
    "nullbg.hl3": "Background replacement: transparent, solid, gradients, blur, or custom image",
    "nullbg.hl4": "Auto-Crop transparent margins, drop shadow & batch ZIP export + SK/EN UI",
    "nullbg.howTitle": "How It Works Step by Step",
    "nullbg.s1Title": "Drop images or paste with Ctrl+V",
    "nullbg.s1Desc": "Select single photos, drag a batch, paste from clipboard, or load from a URL.",
    "nullbg.s2Title": "Browser caches local ISNet ONNX weights",
    "nullbg.s2Desc": "On first run, the ~40 MB model is cached locally — your images never leave your device.",
    "nullbg.s3Title": "On-device WebGPU / WASM inference",
    "nullbg.s3Desc": "ONNX Runtime isolates the foreground subject right on your local hardware.",
    "nullbg.s4Title": "Refine in Studio & export full-HD",
    "nullbg.s4Desc": "Touch up edges with the refine brush, swap backgrounds, and export PNG or ZIP free.",
    "nullbg.thumb1Title": "NullBG Live Studio",
    "nullbg.thumb1Sub": "Dropzone, sample presets & SK/EN switcher",
    "nullbg.thumb2Title": "Split Compare Preview",
    "nullbg.thumb2Sub": "Real-time original vs. transparent cutout",

    "shardlock.dossierBadge": "02 // WINDOWS ENGINE + E2EE MOBILE REMOTE",
    "shardlock.dossierTagline": "Hardened parental control and screen-time manager for Windows built in Rust & Tauri v2 — zero accounts, end-to-end encrypted phone control.",
    "shardlock.btnRemote": "Open Remote Web App",
    "shardlock.btnDownload": "Download Windows v0.2.2",
    "shardlock.aboutTitle": "What ShardLock Is",
    "shardlock.aboutP1": "ShardLock is engineered to resist casual tampering like changing the Windows clock or killing a tray app. It runs as a background Windows service backed by a companion watchdog process and monotonic time verification.",
    "shardlock.aboutP2": "Parents can manage rules locally over Wi-Fi via the Axum dashboard or remotely from anywhere using the mobile PWA. All remote commands are encrypted end-to-end with AES-256-GCM and a pairing code kept solely in the URL #hash.",
    "shardlock.hl1": "Media-aware tracking: pauses idle >=60s unless WASAPI audio or fullscreen media is active",
    "shardlock.hl2": "App & website blocking by executable path, filename, SHA-256 hash, PE metadata & DNS/hosts",
    "shardlock.hl3": "Isolated lock desktop with child 'Ask for More Time' flow & Argon2id PIN protection",
    "shardlock.hl4": "Zero-knowledge Cloudflare Workers relay forwarding opaque AES-256-GCM envelopes",
    "shardlock.howTitle": "How It Works Step by Step",
    "shardlock.s1Title": "Windows Service + Watchdog + Monotonic Clock",
    "shardlock.s1Desc": "Tracks active foreground apps accurately while resisting clock rollbacks and process kills.",
    "shardlock.s2Title": "Real Enforcement & Isolated Lock Desktop",
    "shardlock.s2Desc": "Blocks restricted apps/sites and switches to a locked desktop when daily limits hit.",
    "shardlock.s3Title": "LAN Parent Web Dashboard",
    "shardlock.s3Desc": "Manage limits on home Wi-Fi behind an Argon2id PIN with 5-attempt rate limiting.",
    "shardlock.s4Title": "QR Pairing & Zero-Knowledge E2EE",
    "shardlock.s4Desc": "Scan the QR code to manage PCs remotely — the relay never sees plaintext or accounts.",
    "shardlock.thumb1Title": "ShardLock Cloud / Remote PWA",
    "shardlock.thumb1Sub": "Zero-knowledge encrypted remote web interface",
    "shardlock.thumb2Title": "Local Parent Dashboard",
    "shardlock.thumb2Sub": "Argon2id PIN gate for local network management",
    "shardlock.archLabel": "ZERO-KNOWLEDGE E2EE DATA FLOW",
    "shardlock.archN1": "Windows Service",
    "shardlock.archN1Sub": "Rust + Tauri v2",
    "shardlock.archN2": "Blind Relay",
    "shardlock.archN2Sub": "AES-256-GCM envelopes",
    "shardlock.archN3": "Mobile PWA",
    "shardlock.archN3Sub": "Web Crypto + QR #hash",

    "nextProject.eyebrow": "PROJECT 03 // COMMUNITY DRIVEN",
    "nextProject.title": "The next free tool could be your idea",
    "nextProject.desc": "Have an idea for a useful free utility or a feature you want added? Send it through the Ideas Forge or email me directly.",
    "nextProject.btnForm": "Suggest a Project",

    "notfound.title": "This shard does not exist",
    "notfound.desc": "The page you are looking for moved or never existed. Head back home or explore the projects.",
    "notfound.home": "Back Home",
    "notfound.projects": "View Projects"
  }
};

export function getLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "sk" || saved === "en") return saved;
  } catch {
    // ignore storage access issues
  }
  const navLang = (navigator.language || "en").toLowerCase();
  return navLang.startsWith("sk") || navLang.startsWith("cs") ? "sk" : "en";
}

export function t(key, lang = getLanguage()) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  return dict[key] ?? TRANSLATIONS.en[key] ?? key;
}

export function applyTranslations(lang) {
  const activeLang = lang === "sk" ? "sk" : "en";
  document.documentElement.lang = activeLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = t(key, activeLang);
    if (val !== undefined) {
      el.innerHTML = val;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    el.setAttribute("placeholder", t(key, activeLang));
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    el.setAttribute("aria-label", t(key, activeLang));
  });

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    const isMatch = btn.getAttribute("data-lang-btn") === activeLang;
    btn.classList.toggle("is-active", isMatch);
    btn.setAttribute("aria-pressed", String(isMatch));
  });
}

export function initI18n() {
  const initial = getLanguage();
  applyTranslations(initial);

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-lang-btn");
      if (next !== "sk" && next !== "en") return;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore storage access issues
      }
      applyTranslations(next);
      window.dispatchEvent(new CustomEvent("nullshard:langchange", { detail: { lang: next } }));
    });
  });
}
