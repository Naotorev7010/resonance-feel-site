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

function playHeroEntrance() {
  if (!heroCharacters) return;
  const shuffled = [...heroCast].sort(() => Math.random() - 0.5);
  heroCharacters.innerHTML = "";
  shuffled.forEach((character, index) => {
    const side = index < 3 ? "left" : "right";
    const slot = index % 3;
    const figure = document.createElement("figure");
    figure.className = "hero-char is-entering";
    figure.dataset.side = side;
    figure.dataset.slot = String(slot);
    figure.style.animationDelay = `${0.1 + index * 0.16}s`;
    const img = document.createElement("img");
    img.src = character.src;
    img.alt = character.name;
    img.loading = "eager";
    const caption = document.createElement("figcaption");
    caption.textContent = character.name;
    figure.append(img, caption);
    heroCharacters.appendChild(figure);
    figure.addEventListener("animationend", () => {
      figure.classList.remove("is-entering");
      figure.classList.add("is-landed");
    }, { once: true });
  });
}

if (heroCharacters) {
  if (reducedMotion.matches) {
    // No fly-in for reduced motion: show the cast statically.
    const shuffled = [...heroCast].sort(() => Math.random() - 0.5);
    shuffled.forEach((character, index) => {
      const side = index < 3 ? "left" : "right";
      const figure = document.createElement("figure");
      figure.className = "hero-char is-landed";
      figure.dataset.side = side;
      figure.dataset.slot = String(index % 3);
      const img = document.createElement("img");
      img.src = character.src;
      img.alt = character.name;
      const caption = document.createElement("figcaption");
      caption.textContent = character.name;
      figure.append(img, caption);
      heroCharacters.appendChild(figure);
    });
  } else {
    playHeroEntrance();
  }
  if (replayEntrance) {
    replayEntrance.addEventListener("click", playHeroEntrance);
  }
}
