import { initFx } from "../js/fx.js";

const TARGET_EMAIL = "nullsh4rd@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${TARGET_EMAIL}`;

const I18N = {
  sk: {
    "nav.home": "Domov",
    "nav.projects": "Projekty",
    "nav.beta": "Beta",
    "nav.contact": "Kontakt",
    "hero.eyebrow": "NULLSHARD BETA PROGRAM",
    "hero.title": 'Staň sa <span class="text-shard-gradient">Beta testerom</span>',
    "hero.lead": "Vyplň krátky formulár nižšie. Po schválení ti na e-mail pošleme tvoj 6-miestny NullShard Beta kód, ktorým odomkneš beta funkcie vo všetkých NullShard aplikáciách (vrátane rozšírenia pre ShardPrism).",
    "perk1.title": "ShardPrism Connector",
    "perk1.desc": "Tlačidlo sťahovania priamo na YouTube a YouTube Music + auto-cookies.",
    "perk2.title": "Jeden kód pre ekosystém",
    "perk2.desc": "Rovnaký 6-miestny prístupový kód odomyká beta funkcie v ďalších appkách.",
    "perk3.title": "100% zadarmo",
    "perk3.desc": "Bez predplatného a bez trackingu. Stačí zadať e-mail na zaslanie kódu.",
    "form.emailLabel": "Tvoj e-mail *",
    "form.nameLabel": "Meno / prezývka (voliteľné)",
    "form.appsLabel": "Ktoré aplikácie chceš testovať?",
    "form.allApps": "Všetky",
    "form.platLabel": "Tvoj operačný systém",
    "form.noteLabel": "Poznámka (voliteľné)",
    "form.submit": "Požiadať o Beta prístup",
    "form.sending": "Odosielam…",
    "form.gmail": "Otvoriť v Gmaili",
    "form.mailto": "Poslať e-mailom",
    "form.hint": "Po odoslaní formulára skontrolujem žiadosť a na zadaný e-mail ti pošlem 6-miestny NullShard Beta kód. Kód nikdy nezverejňujeme verejne na webe.",
    "err.email": "Zadaj prosím platnú e-mailovú adresu.",
    "err.send": "Automatické odoslanie zlyhalo. Použi tlačidlo „Otvoriť v Gmaili“ alebo „Poslať e-mailom“ nižšie.",
    "success.title": "Žiadosť bola odoslaná",
    "success.body": "Ďakujem! Po schválení ti na tvoj e-mail pošleme 6-miestny NullShard Beta kód, ktorým odomkneš beta funkcie (napríklad rozšírenie prehliadača v ShardPrism).",
    "success.download": "Stiahnuť ShardPrism ↗",
    "success.home": "Späť na domov"
  },
  en: {
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.beta": "Beta",
    "nav.contact": "Contact",
    "hero.eyebrow": "NULLSHARD BETA PROGRAM",
    "hero.title": 'Become a <span class="text-shard-gradient">Beta Tester</span>',
    "hero.lead": "Fill out the short form below. Once approved, we'll email you a 6-letter NullShard Beta code to unlock beta features across all NullShard apps (including the ShardPrism browser extension).",
    "perk1.title": "ShardPrism Connector",
    "perk1.desc": "Download button directly inside YouTube and YouTube Music + auto-cookies.",
    "perk2.title": "One code for the ecosystem",
    "perk2.desc": "The same 6-letter access code unlocks beta features in upcoming NullShard apps.",
    "perk3.title": "100% free",
    "perk3.desc": "No subscriptions, no tracking. Just enter your email to receive your code.",
    "form.emailLabel": "Your email *",
    "form.nameLabel": "Name / handle (optional)",
    "form.appsLabel": "Which apps do you want to test?",
    "form.allApps": "All",
    "form.platLabel": "Your operating system",
    "form.noteLabel": "Note (optional)",
    "form.submit": "Request Beta Access",
    "form.sending": "Sending…",
    "form.gmail": "Open in Gmail",
    "form.mailto": "Send via Email",
    "form.hint": "After submitting, we'll review your request and send your 6-letter NullShard Beta code to your email.",
    "err.email": "Please enter a valid email address.",
    "err.send": "Automatic submission failed. Please use “Open in Gmail” or “Send via Email” below.",
    "success.title": "Request sent",
    "success.body": "Thank you! Once approved, we'll email you a 6-letter NullShard Beta code to unlock beta features across NullShard apps.",
    "success.download": "Download ShardPrism ↗",
    "success.home": "Back to Home"
  }
};

let currentLang = "sk";

function applyLang(lang) {
  currentLang = lang === "en" ? "en" : "sk";
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-blang]").forEach((btn) => {
    const active = btn.getAttribute("data-blang") === currentLang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-b]").forEach((el) => {
    const key = el.getAttribute("data-b");
    const val = I18N[currentLang][key];
    if (!val) return;
    if (key === "hero.title") el.innerHTML = val;
    else el.textContent = val;
  });
}

function getSelectedValues(groupId, fallback) {
  const group = document.getElementById(groupId);
  if (!group) return fallback;
  const vals = Array.from(group.querySelectorAll(".is-selected[data-value]"))
    .map((b) => b.getAttribute("data-value"));
  return vals.length ? vals.join(", ") : fallback;
}

function initChipGroup(groupId, multi = false) {
  const group = document.getElementById(groupId);
  if (!group) return;
  group.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-value]");
    if (!btn) return;
    if (multi) {
      const next = !btn.classList.contains("is-selected");
      btn.classList.toggle("is-selected", next);
      btn.setAttribute("aria-pressed", String(next));
    } else {
      group.querySelectorAll("[data-value]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-selected", active);
        b.setAttribute("aria-pressed", String(active));
      });
    }
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || "").trim());
}

function buildPayload() {
  const email = (document.getElementById("beta-email").value || "").trim();
  const name = (document.getElementById("beta-name").value || "").trim();
  const note = (document.getElementById("beta-note").value || "").trim();
  const apps = getSelectedValues("beta-apps-group", "ShardPrism");
  const platform = getSelectedValues("beta-plat-group", "Windows");
  const errBox = document.getElementById("beta-form-error");

  if (!isValidEmail(email)) {
    errBox.textContent = I18N[currentLang]["err.email"];
    errBox.classList.add("is-visible");
    document.getElementById("beta-email").focus();
    return null;
  }
  errBox.classList.remove("is-visible");

  const subject = `[NullShard Beta] Žiadosť — ${email}`;
  const body = [
    "NullShard Beta Tester Application",
    `Email: ${email}`,
    name ? `Name: ${name}` : null,
    `Apps: ${apps}`,
    `Platform: ${platform}`,
    note ? `Note: ${note}` : null,
    "",
    "Sent via https://nullsh4ard.github.io/beta"
  ].filter((l) => l !== null).join("\n");

  return { email, name, apps, platform, note, subject, body };
}

initFx();
applyLang("sk");
initChipGroup("beta-apps-group", true);
initChipGroup("beta-plat-group", false);

document.querySelectorAll("[data-blang]").forEach((btn) => {
  btn.addEventListener("click", () => applyLang(btn.getAttribute("data-blang")));
});

const form = document.getElementById("beta-form");
const submitBtn = document.getElementById("beta-submit-btn");
const errBox = document.getElementById("beta-form-error");
const successBox = document.getElementById("beta-success");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = buildPayload();
  if (!payload) return;

  submitBtn.disabled = true;
  submitBtn.textContent = I18N[currentLang]["form.sending"];

  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: payload.subject,
        _template: "table",
        _captcha: "false",
        email: payload.email,
        name: payload.name || "-",
        apps: payload.apps,
        platform: payload.platform,
        note: payload.note || "-"
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    form.style.display = "none";
    successBox.classList.add("is-visible");
  } catch {
    errBox.textContent = I18N[currentLang]["err.send"];
    errBox.classList.add("is-visible");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = I18N[currentLang]["form.submit"];
  }
});

document.getElementById("beta-gmail-btn").addEventListener("click", () => {
  const payload = buildPayload();
  if (!payload) return;
  const url = new URL("https://mail.google.com/mail/");
  url.searchParams.set("view", "cm");
  url.searchParams.set("fs", "1");
  url.searchParams.set("to", TARGET_EMAIL);
  url.searchParams.set("su", payload.subject);
  url.searchParams.set("body", payload.body);
  window.open(url.toString(), "_blank", "noopener,noreferrer");
});

document.getElementById("beta-mailto-btn").addEventListener("click", () => {
  const payload = buildPayload();
  if (!payload) return;
  window.location.href = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;
});
