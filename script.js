"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");
const progressBar = document.querySelector(".scroll-progress");
const backToTop = document.querySelector(".back-to-top");

function closeMenu() {
  if (!menuToggle || !primaryNav) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "メニューを開く");
  primaryNav.classList.remove("is-open");
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "メニューを開く" : "メニューを閉じる");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

function updateScrollUI() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
  if (progressBar) progressBar.style.width = `${progress}%`;
  if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 500);
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
window.addEventListener("resize", updateScrollUI);
updateScrollUI();

const navLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')];
const trackedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter((section) => section instanceof HTMLElement);

if ("IntersectionObserver" in window && trackedSections.length > 0) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  trackedSections.forEach((section) => sectionObserver.observe(section));
}
const glitchLogos = [...document.querySelectorAll(".glitch-logo")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reducedMotion.matches) {
  glitchLogos.forEach((logo, index) => {
    const triggerGlitch = () => {
      logo.classList.add("is-glitching");
      window.setTimeout(() => logo.classList.remove("is-glitching"), 220);
    };

    const scheduleGlitch = () => {
      window.setTimeout(() => {
        triggerGlitch();
        scheduleGlitch();
      }, 2800 + Math.random() * 4200 + index * 260);
    };

    logo.addEventListener("pointerenter", triggerGlitch);
    scheduleGlitch();
  });
}

/* Hero character entrance: 6 characters, 3 from the left, 3 from the right, random assignment. Hero only. */
const heroCharacters = document.querySelector(".hero-characters");
const replayEntrance = document.querySelector("#replay-hero-entrance");
const heroCast = [
  { name: "トウカ", src: "Resonance%20Feel/ボードゲーム：キャラクター/ミニキャラ/トウカミニ.png" },
  { name: "フェン", src: "Resonance%20Feel/ボードゲーム：キャラクター/ミニキャラ/フェンミニ.png" },
  { name: "ムサシ", src: "Resonance%20Feel/ボードゲーム：キャラクター/ミニキャラ/ムサシミニ.png" },
  { name: "リリス", src: "Resonance%20Feel/ボードゲーム：キャラクター/ミニキャラ/リリスミニ.png" },
  { name: "ミシロ", src: "Resonance%20Feel/ボードゲーム：キャラクター/ミニキャラ/ミシロミニ.png" },
  { name: "ベディ", src: "Resonance%20Feel/ボードゲーム：キャラクター/ミニキャラ/ベディミニ.png" }
];

function landFigure(figure) {
  figure.classList.remove("is-entering");
  figure.classList.add("is-landed");
}

function playHeroEntrance() {
  if (!heroCharacters) return;
  // Use the figures already in the HTML (so they show even if this script
  // was cached), and reshuffle which character is on which side.
  let figures = [...heroCharacters.querySelectorAll(".hero-char")];
  if (figures.length === 0) {
    heroCast.forEach((character) => {
      const figure = document.createElement("figure");
      figure.className = "hero-char";
      const img = document.createElement("img");
      img.src = character.src;
      img.alt = character.name;
      img.loading = "eager";
      const caption = document.createElement("figcaption");
      caption.textContent = character.name;
      figure.append(img, caption);
      heroCharacters.appendChild(figure);
    });
    figures = [...heroCharacters.querySelectorAll(".hero-char")];
  }
  const shuffled = [...figures].sort(() => Math.random() - 0.5);
  shuffled.forEach((figure, index) => {
    const side = index < 3 ? "left" : "right";
    const slot = index % 3;
    figure.dataset.side = side;
    figure.dataset.slot = String(slot);
    figure.style.animationDelay = `${0.1 + index * 0.16}s`;
    figure.classList.remove("is-landed");
    figure.classList.add("is-entering");
    // Restart the CSS animation even if the class was already present.
    void figure.offsetWidth;
    figure.addEventListener("animationend", () => landFigure(figure), { once: true });
    window.setTimeout(() => landFigure(figure), 1400 + index * 160);
  });
}

if (heroCharacters) {
  if (reducedMotion.matches) {
    [...heroCharacters.querySelectorAll(".hero-char")].forEach((figure) => landFigure(figure));
  } else {
    playHeroEntrance();
  }
  if (replayEntrance) {
    replayEntrance.addEventListener("click", playHeroEntrance);
  }
}
