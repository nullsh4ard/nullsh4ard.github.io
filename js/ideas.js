/**
 * Ideas Forge & Contact interactions:
 * Routes user proposals cleanly to pre-filled GitHub Issues, mailto/Gmail Web
 * for nullsh4rd@gmail.com, or clipboard copy without any backend.
 */

import { getLanguage, t } from "./i18n.js";
import { showToast } from "./fx.js";

const EMAIL = "nullsh4rd@gmail.com";

const CATEGORY_TARGETS = {
  "new-app": { repo: "nullsh4ard/nullsh4ard.github.io", label: "idea", prefix: "[New App Idea]" },
  nullbg: { repo: "nullsh4ard/NullBG", label: "enhancement", prefix: "[NullBG]" },
  shardlock: { repo: "nullsh4ard/ShardLock", label: "enhancement", prefix: "[ShardLock]" },
  feedback: { repo: "nullsh4ard/nullsh4ard.github.io", label: "feedback", prefix: "[Feedback]" }
};

function selectChoiceChip(group, value) {
  group.querySelectorAll("[data-value]").forEach((btn) => {
    const active = btn.getAttribute("data-value") === value;
    btn.classList.toggle("is-selected", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function getSelectedValue(group, fallback) {
  const active = group?.querySelector(".is-selected[data-value]");
  return active ? active.getAttribute("data-value") : fallback;
}

export function initIdeasForge() {
  // Contact copy email button
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        showToast(t("toast.copiedEmail"));
      } catch {
        window.prompt("Copy email:", EMAIL);
      }
    });
  }

  const form = document.getElementById("ideas-form");
  if (!form) return;

  const catGroup = document.getElementById("idea-category-group");
  const platGroup = document.getElementById("idea-platform-group");
  const titleInput = document.getElementById("idea-title");
  const descInput = document.getElementById("idea-desc");
  const authorInput = document.getElementById("idea-author");
  const contactInput = document.getElementById("idea-contact");
  const errBox = document.getElementById("idea-error");

  [catGroup, platGroup].forEach((group) => {
    if (!group) return;
    group.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-value]");
      if (!btn) return;
      selectChoiceChip(group, btn.getAttribute("data-value"));
    });
  });

  // Quick spark starter chips
  document.querySelectorAll("[data-spark]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-spark-cat") || "new-app";
      const plat = btn.getAttribute("data-spark-plat") || "Web";
      const titleKey = btn.getAttribute("data-spark-title");
      const descKey = btn.getAttribute("data-spark-desc");

      if (catGroup) selectChoiceChip(catGroup, cat);
      if (platGroup) selectChoiceChip(platGroup, plat);
      if (titleInput && titleKey) titleInput.value = t(titleKey);
      if (descInput && descKey) descInput.value = t(descKey);
      if (errBox) errBox.classList.remove("is-visible");

      titleInput?.focus();
      showToast(t("toast.prefilledSpark"));
    });
  });

  function buildPayload() {
    const title = (titleInput?.value || "").trim();
    const desc = (descInput?.value || "").trim();
    const author = (authorInput?.value || "").trim();
    const contact = (contactInput?.value || "").trim();
    const cat = getSelectedValue(catGroup, "new-app");
    const platform = getSelectedValue(platGroup, "Web");
    const target = CATEGORY_TARGETS[cat] || CATEGORY_TARGETS["new-app"];
    const lang = getLanguage();

    if (!title || !desc) {
      if (errBox) {
        errBox.textContent = t("ideas.errMissing", lang);
        errBox.classList.add("is-visible");
      }
      if (!title) titleInput?.focus();
      else descInput?.focus();
      return null;
    }

    if (errBox) errBox.classList.remove("is-visible");

    const fullTitle = `${target.prefix} ${title}`;
    const bodyLines = [
      `### Proposal / Návrh`,
      desc,
      "",
      `- **Category:** ${cat}`,
      `- **Platform:** ${platform}`,
      author ? `- **Submitted by:** ${author}` : null,
      contact ? `- **Reply contact:** ${contact}` : null,
      "",
      `---`,
      `Sent via https://nullsh4ard.github.io/`
    ].filter((line) => line !== null);

    return {
      target,
      fullTitle,
      body: bodyLines.join("\n")
    };
  }

  document.getElementById("submit-github")?.addEventListener("click", () => {
    const payload = buildPayload();
    if (!payload) return;
    const url = new URL(`https://github.com/${payload.target.repo}/issues/new`);
    url.searchParams.set("title", payload.fullTitle);
    url.searchParams.set("body", payload.body);
    url.searchParams.set("labels", payload.target.label);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  });

  document.getElementById("submit-email")?.addEventListener("click", () => {
    const payload = buildPayload();
    if (!payload) return;
    const subject = encodeURIComponent(payload.fullTitle);
    const body = encodeURIComponent(payload.body);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  });

  document.getElementById("submit-gmail")?.addEventListener("click", () => {
    const payload = buildPayload();
    if (!payload) return;
    const url = new URL("https://mail.google.com/mail/");
    url.searchParams.set("view", "cm");
    url.searchParams.set("fs", "1");
    url.searchParams.set("to", EMAIL);
    url.searchParams.set("su", payload.fullTitle);
    url.searchParams.set("body", payload.body);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  });

  document.getElementById("submit-copy")?.addEventListener("click", async () => {
    const payload = buildPayload();
    if (!payload) return;
    const text = `${payload.fullTitle}\n\n${payload.body}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast(t("toast.copiedProposal"));
    } catch {
      window.prompt("Copy proposal:", text);
    }
  });
}
