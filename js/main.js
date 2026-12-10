"use strict";

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

function setupThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.querySelector("[data-theme-toggle]");
  const storageKey = "ts-portfolio-theme";

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.setAttribute("data-theme", "dark");
    }
    if (!toggleBtn) return;

    const isLight = theme === "light";
    toggleBtn.setAttribute("aria-pressed", String(isLight));
    toggleBtn.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");

    const label = toggleBtn.querySelector("[data-theme-label]");
    const iconUse = toggleBtn.querySelector("use");
    if (label) label.textContent = isLight ? "Dark" : "Light";
    if (iconUse) iconUse.setAttribute("href", isLight ? "assets/icons.svg#moon" : "assets/icons.svg#sun");
  }

  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem(storageKey);
  } catch {
    savedTheme = null;
  }

  const initialTheme = savedTheme || "dark";
  applyTheme(initialTheme);

  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "light" ? "dark" : "light";
    applyTheme(next);
    try {
      window.localStorage.setItem(storageKey, next);
    } catch {
      /* Ignore storage restriction errors */
    }
  });
}

function setupMobileNav() {
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const menu = document.getElementById("site-menu");
  if (!menuBtn || !menu) return;

  function setOpen(open) {
    menu.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    const iconUse = menuBtn.querySelector("use");
    if (iconUse) {
      iconUse.setAttribute("href", open ? "assets/icons.svg#x" : "assets/icons.svg#menu");
    }
  }

  menuBtn.addEventListener("click", () => {
    const isOpen = menu.classList.contains("is-open");
    setOpen(!isOpen);
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      setOpen(false);
      menuBtn.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      menu.classList.contains("is-open") &&
      !menu.contains(event.target) &&
      !menuBtn.contains(event.target)
    ) {
      setOpen(false);
    }
  });
}

function setupRoleTicker() {
  const wrapper = document.querySelector("[data-role-ticker]");
  if (!wrapper) return;

  const output = wrapper.querySelector("[data-role-text]");
  const toggleBtn = wrapper.querySelector("[data-role-toggle]");
  const iconUse = toggleBtn?.querySelector("use");
  if (!output || !toggleBtn || !iconUse) return;

  const roles = [
    "5th Sem CSE Undergraduate",
    "Full-Stack Web Developer",
    "Frontend & UI Systems Builder",
    "Python & JavaScript Programmer"
  ];

  let index = 0;
  let charCount = roles[0].length;
  let deleting = true;
  let paused = false;
  let timerId = 0;

  function schedule(ms) {
    window.clearTimeout(timerId);
    timerId = window.setTimeout(tick, ms);
  }

  function tick() {
    const current = roles[index];
    charCount += deleting ? -1 : 1;
    output.textContent = current.slice(0, charCount);

    if (charCount === 0) {
      index = (index + 1) % roles.length;
      deleting = false;
      schedule(260);
    } else if (charCount === current.length) {
      deleting = true;
      schedule(2200);
    } else {
      schedule(deleting ? 30 : 48);
    }
  }

  function syncState() {
    window.clearTimeout(timerId);
    const reduced = reducedMotionQuery.matches;
    toggleBtn.hidden = reduced;
    const active = !reduced && !paused;
    wrapper.classList.toggle("is-typing", active);
    toggleBtn.setAttribute("aria-label", paused ? "Play role animation" : "Pause role animation");
    iconUse.setAttribute("href", paused ? "assets/icons.svg#play" : "assets/icons.svg#pause");

    if (reduced) {
      index = 0;
      charCount = roles[0].length;
      output.textContent = roles[0];
      deleting = true;
    } else if (active) {
      schedule(2000);
    }
  }

  toggleBtn.addEventListener("click", () => {
    paused = !paused;
    syncState();
  });

  reducedMotionQuery.addEventListener("change", syncState);
  syncState();
}

function setupScrollReveal() {
  const targets = document.querySelectorAll("[data-reveal]");
  if (!targets.length) return;

  if (!("IntersectionObserver" in window) || reducedMotionQuery.matches) {
    targets.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.01, rootMargin: "0px 0px 160px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

function setupBackToTop() {
  const btn = document.querySelector("[data-back-to-top]");
  const brand = document.querySelector(".brand");
  if (!btn) return;

  const update = () => {
    btn.hidden = window.scrollY < 320 && document.activeElement !== btn;
  };

  window.addEventListener("scroll", update, { passive: true });
  btn.addEventListener("blur", update);
  btn.addEventListener("click", () => {
    brand?.focus({ preventScroll: true });
    window.scrollTo({
      top: 0,
      behavior: reducedMotionQuery.matches ? "auto" : "smooth"
    });
  });
  update();
}

function setupPrintButtons() {
  document.querySelectorAll("[data-print-page]").forEach((btn) => {
    btn.hidden = false;
    btn.addEventListener("click", () => window.print());
  });
}

setupThemeToggle();
setupMobileNav();
setupRoleTicker();
setupScrollReveal();
setupBackToTop();
setupPrintButtons();
