/**
 * Dedicated Projects page interactivity:
 * Screenshot gallery switcher, fullscreen lightbox viewer, and jump-bar active state.
 */

export function initProjectsPage() {
  // Gallery switchers
  document.querySelectorAll("[data-gallery]").forEach((gallery) => {
    const mainImg = gallery.querySelector("[data-gallery-main]");
    const urlBar = gallery.querySelector("[data-gallery-url]");
    const thumbs = gallery.querySelectorAll("[data-thumb]");

    if (!mainImg || !thumbs.length) return;

    thumbs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-src");
        const alt = btn.getAttribute("data-alt") || mainImg.alt;
        const urlText = btn.getAttribute("data-url");

        if (src) mainImg.src = src;
        mainImg.alt = alt;
        if (urlBar && urlText) urlBar.textContent = urlText;

        thumbs.forEach((t) => {
          const active = t === btn;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-pressed", String(active));
        });
      });
    });
  });

  // Lightbox Modal
  const lightbox = document.getElementById("ns-lightbox");
  const lbImg = document.getElementById("ns-lightbox-img");
  const lbCap = document.getElementById("ns-lightbox-cap");
  const lbClose = document.getElementById("ns-lightbox-close");

  if (lightbox && lbImg && lbClose) {
    const openLightbox = (src, alt) => {
      lbImg.src = src;
      lbImg.alt = alt || "";
      if (lbCap) lbCap.textContent = alt || "";
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      lbClose.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
    };

    document.querySelectorAll("[data-zoom-trigger]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const img = trigger.querySelector("img");
        if (img) openLightbox(img.src, img.alt);
      });
    });

    lbClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }

  // Active section highlight in jump bar
  const jumpLinks = Array.from(document.querySelectorAll(".jump-pill[data-target]"));
  const sections = jumpLinks
    .map((link) => document.getElementById(link.getAttribute("data-target")))
    .filter(Boolean);

  if (jumpLinks.length && sections.length && typeof IntersectionObserver !== "undefined") {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            jumpLinks.forEach((link) => {
              link.classList.toggle(
                "is-active",
                link.getAttribute("data-target") === entry.target.id
              );
            });
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}
