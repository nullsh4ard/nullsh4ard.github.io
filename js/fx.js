/**
 * Visual effects, cursor-reactive shard spotlights, ambient canvas,
 * scroll reveals, mobile nav drawer, and toast helper.
 */

let toastTimer = null;

export function showToast(message) {
  let toast = document.getElementById("ns-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "ns-toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3200);
}

function initCardSpotlights() {
  if (window.matchMedia("(pointer: coarse)").matches) return;

  document.querySelectorAll(".shard-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", `${x.toFixed(1)}%`);
      card.style.setProperty("--my", `${y.toFixed(1)}%`);
    });
  });
}

function initHeroTilt() {
  const stage = document.querySelector(".hero-emblem-stage");
  if (!stage) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (window.matchMedia("(pointer: coarse)").matches) return;

  const wrap = stage.closest(".hero-emblem-wrap") || stage;
  wrap.addEventListener("pointermove", (e) => {
    const rect = wrap.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    stage.style.setProperty("--ry", `${(nx * 14).toFixed(2)}deg`);
    stage.style.setProperty("--rx", `${(-ny * 14).toFixed(2)}deg`);
  });

  wrap.addEventListener("pointerleave", () => {
    stage.style.setProperty("--ry", "0deg");
    stage.style.setProperty("--rx", "0deg");
  });
}

function initScrollReveals() {
  const items = Array.from(document.querySelectorAll("[data-reveal]"));
  if (!items.length) return;

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    typeof IntersectionObserver === "undefined"
  ) {
    items.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const revealVisibleNow = () => {
    const thresholdY = window.innerHeight * 1.15;
    items.forEach((el) => {
      if (el.classList.contains("is-revealed")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < thresholdY) {
        el.classList.add("is-revealed");
      }
    });
  };

  revealVisibleNow();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 100px 0px" }
  );

  items.forEach((el, idx) => {
    if (!el.classList.contains("is-revealed")) {
      el.style.transitionDelay = `${Math.min(idx % 3, 2) * 55}ms`;
      observer.observe(el);
    }
  });
}

function initMobileNav() {
  const toggle = document.getElementById("nav-mobile-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", () => {
    const isOpen = drawer.classList.contains("is-open");
    setOpen(!isOpen);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}

function initShardCanvas() {
  const canvas = document.getElementById("shard-canvas");
  if (!canvas) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = null;
  let paused = document.hidden;
  const pointer = { x: -9999, y: -9999 };

  const count = window.innerWidth < 768 ? 22 : 42;
  const shards = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seed() {
    shards.length = 0;
    for (let i = 0; i < count; i++) {
      shards.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.24 - 0.04,
        size: 1.5 + Math.random() * 2.8,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.008,
        cyan: Math.random() > 0.38
      });
    }
  }

  function draw() {
    if (paused) return;
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < shards.length; i++) {
      const s = shards[i];
      s.x += s.vx;
      s.y += s.vy;
      s.angle += s.spin;

      if (s.x < -20) s.x = width + 20;
      if (s.x > width + 20) s.x = -20;
      if (s.y < -20) s.y = height + 20;
      if (s.y > height + 20) s.y = -20;

      // Connect nearby shards gently
      for (let j = i + 1; j < shards.length; j++) {
        const o = shards[j];
        const dx = s.x - o.x;
        const dy = s.y - o.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 150 * 150) {
          const alpha = (1 - Math.sqrt(distSq) / 150) * 0.14;
          ctx.strokeStyle = `rgba(24, 228, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(o.x, o.y);
          ctx.stroke();
        }
      }

      // Pointer crystal refraction line
      const pdx = s.x - pointer.x;
      const pdy = s.y - pointer.y;
      const pDistSq = pdx * pdx + pdy * pdy;
      if (pDistSq < 170 * 170) {
        const alpha = (1 - Math.sqrt(pDistSq) / 170) * 0.28;
        ctx.strokeStyle = `rgba(20, 120, 255, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
      }

      // Draw faceted diamond micro-shard
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.angle);
      ctx.fillStyle = s.cyan ? "rgba(24, 228, 255, 0.55)" : "rgba(20, 120, 255, 0.5)";
      ctx.beginPath();
      ctx.moveTo(0, -s.size * 1.4);
      ctx.lineTo(s.size * 0.75, 0);
      ctx.lineTo(0, s.size * 1.4);
      ctx.lineTo(-s.size * 0.75, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    rafId = window.requestAnimationFrame(draw);
  }

  resize();
  seed();

  window.addEventListener("resize", () => {
    resize();
    seed();
  });

  if (!window.matchMedia("(pointer: coarse)").matches) {
    window.addEventListener("pointermove", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    });
    window.addEventListener("pointerleave", () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });
  }

  document.addEventListener("visibilitychange", () => {
    paused = document.hidden;
    if (!paused) {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(draw);
    }
  });

  if (!paused) {
    rafId = window.requestAnimationFrame(draw);
  }
}

export function initFx() {
  initCardSpotlights();
  initHeroTilt();
  initScrollReveals();
  initMobileNav();
  initShardCanvas();
}
