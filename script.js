const root = document.documentElement;
const body = document.body;
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const header = document.querySelector(".site-header");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

body.classList.add("js-motion");
requestAnimationFrame(() => root.classList.add("is-ready"));

const setMenuOpen = (open) => {
  menuButton?.setAttribute("aria-expanded", String(open));
  menuButton?.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  navigation?.classList.toggle("is-open", open);
  body.classList.toggle("menu-open", open);
};

menuButton?.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});
navigation?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton?.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuButton.focus();
  }
});

document.addEventListener("pointerdown", (event) => {
  if (!navigation?.classList.contains("is-open")) return;
  if (navigation.contains(event.target) || menuButton?.contains(event.target)) return;
  setMenuOpen(false);
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -34px 0px" });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
const navTargets = navLinks
  .map((link) => ({ link, target: document.querySelector(link.getAttribute("href")) }))
  .filter((item) => item.target);

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.removeAttribute("aria-current"));
      const active = navTargets.find((item) => item.target === entry.target);
      active?.link.setAttribute("aria-current", "location");
    });
  }, { rootMargin: "-30% 0px -58% 0px", threshold: 0 });
  navTargets.forEach(({ target }) => navObserver.observe(target));
}

let scrollFrame = 0;
const updateScrollState = () => {
  scrollFrame = 0;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
  root.style.setProperty("--scroll-progress", progress + "%");
  header?.classList.toggle("is-scrolled", window.scrollY > 22);
};
window.addEventListener("scroll", () => {
  if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollState);
}, { passive: true });
window.addEventListener("resize", updateScrollState, { passive: true });
updateScrollState();

if (!reduceMotion) {
  document.querySelectorAll(".feature-card, .download-option").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--pointer-x", (event.clientX - rect.left) + "px");
      card.style.setProperty("--pointer-y", (event.clientY - rect.top) + "px");
    }, { passive: true });
    card.addEventListener("pointerleave", () => {
      card.style.removeProperty("--pointer-x");
      card.style.removeProperty("--pointer-y");
    }, { passive: true });
  });
}

const matrixCanvas = document.querySelector(".matrix-rain");
const matrixContext = matrixCanvas?.getContext("2d", { alpha: true });
if (matrixCanvas && matrixContext && !reduceMotion) {
  const alphabet = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ{}[]<>+*";
  const glyphWidth = 31;
  const lineHeight = 18;
  let columns = [];
  let width = 0;
  let height = 0;
  let previousFrame = 0;
  let lastDraw = 0;
  let animationFrame = 0;
  let pixelRatio = 1;

  const randomGlyph = () => alphabet[Math.floor(Math.random() * alphabet.length)];
  const makeColumn = (y = Math.random() * height) => ({
    y,
    speed: 26 + Math.random() * 38,
    glyphs: Array.from({ length: 7 }, randomGlyph),
    changeAt: 0
  });

  const resizeMatrix = () => {
    pixelRatio = Math.min(window.devicePixelRatio || 1, 1.15);
    width = window.innerWidth;
    height = window.innerHeight;
    matrixCanvas.width = Math.round(width * pixelRatio);
    matrixCanvas.height = Math.round(height * pixelRatio);
    matrixContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    columns = Array.from({ length: Math.ceil(width / glyphWidth) }, () => makeColumn());
    previousFrame = 0;
    if (!document.hidden && !animationFrame) animationFrame = window.requestAnimationFrame(drawMatrix);
  };

  function drawMatrix(timestamp) {
    animationFrame = 0;
    if (document.hidden) return;
    animationFrame = window.requestAnimationFrame(drawMatrix);
    if (timestamp - lastDraw < 62) return;

    const elapsed = previousFrame ? Math.min((timestamp - previousFrame) / 1000, 0.12) : 0;
    previousFrame = timestamp;
    lastDraw = timestamp;
    matrixContext.clearRect(0, 0, width, height);
    matrixContext.font = "12px ui-monospace, SFMono-Regular, Menlo, monospace";
    matrixContext.textBaseline = "top";

    columns.forEach((column, index) => {
      const x = index * glyphWidth + 2;
      column.y += column.speed * elapsed;
      if (timestamp > column.changeAt) {
        column.glyphs[Math.floor(Math.random() * column.glyphs.length)] = randomGlyph();
        column.changeAt = timestamp + 160 + Math.random() * 400;
      }
      for (let tail = 0; tail < column.glyphs.length; tail += 1) {
        const y = column.y - tail * lineHeight;
        if (y < -lineHeight || y > height) continue;
        const alpha = (1 - tail / column.glyphs.length) * 0.31 + 0.045;
        matrixContext.fillStyle = tail === 0
          ? "rgba(207, 255, 202, " + Math.min(.78, alpha + .22) + ")"
          : "rgba(95, 226, 195, " + alpha + ")";
        matrixContext.fillText(column.glyphs[tail], x, y);
      }
      if (column.y - column.glyphs.length * lineHeight > height) {
        column.y = -Math.random() * height * .4;
        column.speed = 26 + Math.random() * 38;
      }
    });
  }

  window.addEventListener("resize", resizeMatrix, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      previousFrame = 0;
    } else if (!animationFrame) {
      animationFrame = window.requestAnimationFrame(drawMatrix);
    }
  });
  resizeMatrix();
}

