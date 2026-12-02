const root = document.documentElement;
const body = document.body;
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const header = document.querySelector(".site-header");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const translations = {
  en: {
    "meta.title": "ASTRAWORK — Minecraft Java on Android",
    "meta.description": "ASTRAWORK is a Minecraft Java launcher for Android. Organize instances, mods, graphics, and touch controls in one place.",
    "brand.home": "ASTRAWORK, home", "brand.subtitle": "ANDROID JAVA LAUNCHER", "menu.open": "Open menu", "menu.close": "Close menu", "nav.label": "Main navigation",
    "nav.features": "Features", "nav.graphics": "Graphics", "nav.strow": "STROW Local", "nav.updates": "What's new", "nav.community": "Community", "nav.download": "Download",
    "language.switchTo": "Switch language to Spanish", "features.strip": "Main features", "strip.java": "MINECRAFT JAVA", "strip.instances": "INSTANCES", "strip.mods": "MODS & SHADERS", "strip.controls": "TOUCH CONTROLS", "strip.android": "ANDROID",
    "hero.title": "Your Minecraft world,<br><span>in your hands.</span>",
    "hero.lead": "Bring your Java instances to your phone. Keep versions, mods, graphics, and touch controls together in one launcher built for Android.",
    "hero.download": "Get ASTRAWORK", "hero.explore": "Explore the launcher", "hero.version": "Version 2.8.9 is ready", "hero.architectures": "ARM64 and ARM32",
    "hero.phoneAria": "ASTRAWORK running on a phone", "hero.phoneAlt": "ASTRAWORK's Matrix-themed home screen showing Java mode, a selected modpack, recommended mods, and the TAP TO PLAY button", "hero.scroll": "Scroll to the next section",
    "download.eyebrow": "ASTRAWORK FOR ANDROID", "download.title": "Download<br><span>ASTRAWORK.</span>", "download.lead": "ASTRAWORK 2.8.9 for Android. Choose the APK that matches your phone architecture.",
    "download.arm64Title": "Android 64-bit", "download.arm64Desc": "ABI arm64-v8a · for most modern phones.", "download.arm32Title": "Android 32-bit", "download.arm32Desc": "ABI armeabi-v7a · for compatible 32-bit ARM phones.", "download.releaseStatus": "OFFICIAL RELEASE · VERSION 2.8.9", "download.vtPrevious": "Previous VirusTotal report · v2.8.8", "download.vt64Text": "ARM64 · The current v2.8.9 APK has not been scanned", "download.vt32Text": "ARM32 · The current v2.8.9 APK has not been scanned", "download.vt64Aria": "View the previous VirusTotal report for ASTRAWORK 2.8.8 ARM64", "download.vt32Aria": "View the previous VirusTotal report for ASTRAWORK 2.8.8 ARM32",
    "download.action": "DOWNLOAD ASTRAWORK.apk", "download.arm64Action": "Download ASTRAWORK 2.8.9 for Android ARM64, 64-bit", "download.arm32Action": "Download ASTRAWORK 2.8.9 for Android ARM32, 32-bit",
    "download.footnote": "ASTRAWORK does not include Minecraft. Playing requires an authorized account and a copy of the game.",
    "download.vtDisclaimer": "VirusTotal reports above are for ASTRAWORK 2.8.8, not the current 2.8.9 APKs. New scans are pending. Automated results may time out or not support the file type and cannot guarantee that a file is threat-free.",
    "features.eyebrow": "MADE FOR PLAY", "features.title": "It starts<br>with your <span>instance.</span>", "features.lead": "Organize your game your way. ASTRAWORK keeps versions and settings close at hand in an interface designed for touchscreens.",
    "features.instancesTitle": "Every world,<br>in its place.", "features.instancesDesc": "Manage game versions and installations with separate settings for each instance.", "features.instancesLabel": "01 / INSTANCES", "features.compatLink": "View compatibility",
    "features.modsTitle": "Choose how<br>to play.", "features.modsDesc": "Set up loaders and manage mods, resource packs, and shaders from your instances.", "features.modsLabel": "02 / MODS", "features.controlsPhoto": "TOUCH CONTROLS", "features.realScreenshot": "REAL SCREENSHOT", "features.controlsLabel": "03 / CONTROLS", "features.controlsAlt": "ASTRAWORK touchscreen controls, with the specified buttons removed",
    "features.controlsTitle": "More controls.<br>More ways to play.", "features.controlsDesc": "Use customizable touchscreen controls or connect a compatible controller.",
    "graphics.eyebrow": "GRAPHICS, YOUR WAY", "graphics.title": "More options<br>for <span>your display.</span>", "graphics.lead": "Choose from built-in renderers and tune the experience for your device. MobileGlues is available without installing a separate app.", "graphics.builtIn": "MobileGlues built in", "graphics.compat": "Shader compatibility depends on your device, driver, game, and mods.", "graphics.details": "Compatibility details",
    "compat.eyebrow": "YOUR SETUP", "compat.title": "Set up. Tune.<br><span>Enter your world.</span>", "compat.lead": "A flexible foundation for organizing your game on Android.", "compat.versions": "Versions", "compat.versionsDesc": "Install and organize compatible Minecraft Java versions.", "compat.loaders": "Loaders and mods", "compat.loadersDesc": "Manage loader installations and the content in your instances.", "compat.renderers": "Renderers", "compat.renderersDesc": "Graphics options vary by GPU and game version.",
    "strow.eyebrow": "STROW LOCAL", "strow.title": "Errors can<br>also give you <span>clues.</span>", "strow.lead": "Analyze logs offline and get likely causes and troubleshooting steps built into ASTRAWORK.", "strow.privacy": "Your data stays on your device", "strow.go": "Go to STROW Local",
    "updates.eyebrow": "PROJECT UPDATES", "updates.title": "Built in the open.<br><span>Moving forward.</span>", "updates.lead": "Follow the latest published release and what the ASTRAWORK project is working on.", "updates.latestTag": "LATEST RELEASE", "updates.releaseTitle": "ASTRAWORK 2.8.9", "updates.releaseDesc": "Current Android release with ARM64 and ARM32 builds available from the official downloads page.", "updates.getRelease": "Get the release", "updates.siteTag": "WEBSITE", "updates.siteTitle": "More ways to follow along", "updates.siteDesc": "This site now has Spanish and English, release notes, and a direct link to the ASTRAWORK Discord community.", "updates.source": "Website source", "updates.virusNote": "VirusTotal links on the download cards refer to the earlier 2.8.8 builds; they are not a scan of 2.8.9.",
    "community.eyebrow": "ASTRAWORK COMMUNITY", "community.title": "Find your people.<br><span>Build together.</span>", "community.lead": "Join the Discord to meet other players, share feedback, and follow project news.", "community.join": "Join the Discord", "community.discord": "Discord server", "community.discordDesc": "Chat, announcements, and community", "community.github": "Website repository", "community.githubDesc": "Read the site source on GitHub",
    "faq.eyebrow": "FAQ", "faq.title": "Before you<br><span>begin.</span>", "faq.minecraftQ": "Does ASTRAWORK include Minecraft?", "faq.minecraftA": "No. ASTRAWORK is a launcher. Game files are downloaded from official sources, and you need an account with legitimate access to play.", "faq.shadersQ": "Can I use shaders on any phone?", "faq.shadersA": "Compatibility depends on the GPU, driver, Minecraft version, and installed mods. MobileGlues requires OpenGL ES 3.x, and each shader may have its own requirements.", "faq.mobilegluesQ": "Do I need to install MobileGlues separately?", "faq.mobilegluesA": "Not to use the renderer built into ASTRAWORK. Graphics may vary between devices.",
    "footer.independent": "ASTRAWORK is an independent project.", "footer.trademark": "Minecraft is a trademark of Mojang Studios and Microsoft.", "footer.backTop": "BACK TO TOP"
  },
  es: {
    "meta.title": "ASTRAWORK — Minecraft Java en Android",
    "meta.description": "ASTRAWORK es un launcher de Minecraft Java para Android. Organiza instancias, mods, gráficos y controles táctiles en un solo lugar.",
    "brand.home": "ASTRAWORK, inicio", "brand.subtitle": "LAUNCHER JAVA PARA ANDROID", "menu.open": "Abrir menú", "menu.close": "Cerrar menú", "nav.label": "Navegación principal",
    "nav.features": "Funciones", "nav.graphics": "Gráficos", "nav.strow": "STROW Local", "nav.updates": "Novedades", "nav.community": "Comunidad", "nav.download": "Descargar",
    "language.switchTo": "Cambiar idioma a inglés", "features.strip": "Funciones principales", "strip.java": "MINECRAFT JAVA", "strip.instances": "INSTANCIAS", "strip.mods": "MODS Y SHADERS", "strip.controls": "CONTROLES TÁCTILES", "strip.android": "ANDROID",
    "hero.title": "Tu mundo de Minecraft,<br><span>en tus manos.</span>",
    "hero.lead": "Lleva tus instancias Java al teléfono. Organiza versiones, mods, gráficos y controles táctiles en un launcher creado para Android.",
    "hero.download": "Obtener ASTRAWORK", "hero.explore": "Conoce el launcher", "hero.version": "Ya está disponible la versión 2.8.9", "hero.architectures": "ARM64 y ARM32",
    "hero.phoneAria": "ASTRAWORK en un teléfono", "hero.phoneAlt": "Pantalla principal de ASTRAWORK con tema Matrix, modo Java, un modpack seleccionado, mods recomendados y el botón TAP TO PLAY", "hero.scroll": "Desplazarse a la siguiente sección",
    "download.eyebrow": "ASTRAWORK PARA ANDROID", "download.title": "Descarga<br><span>ASTRAWORK.</span>", "download.lead": "ASTRAWORK 2.8.9 para Android. Elige el APK compatible con la arquitectura de tu teléfono.",
    "download.arm64Title": "Android de 64 bits", "download.arm64Desc": "ABI arm64-v8a · para la mayoría de los teléfonos modernos.", "download.arm32Title": "Android de 32 bits", "download.arm32Desc": "ABI armeabi-v7a · para teléfonos ARM compatibles de 32 bits.", "download.releaseStatus": "VERSIÓN OFICIAL · VERSIÓN 2.8.9", "download.vtPrevious": "Informe anterior de VirusTotal · v2.8.8", "download.vt64Text": "ARM64 · El APK actual 2.8.9 no se ha analizado", "download.vt32Text": "ARM32 · El APK actual 2.8.9 no se ha analizado", "download.vt64Aria": "Ver el informe anterior de VirusTotal de ASTRAWORK 2.8.8 ARM64", "download.vt32Aria": "Ver el informe anterior de VirusTotal de ASTRAWORK 2.8.8 ARM32",
    "download.action": "DESCARGAR ASTRAWORK.apk", "download.arm64Action": "Descargar ASTRAWORK 2.8.9 para Android ARM64, 64 bits", "download.arm32Action": "Descargar ASTRAWORK 2.8.9 para Android ARM32, 32 bits",
    "download.footnote": "ASTRAWORK no incluye Minecraft. Para jugar se necesita una cuenta autorizada y una copia del juego.",
    "download.vtDisclaimer": "Los informes de VirusTotal de arriba corresponden a ASTRAWORK 2.8.8, no a los APK actuales 2.8.9. Los nuevos análisis están pendientes. Los resultados automáticos pueden agotarse o no admitir el tipo de archivo y no garantizan que esté libre de amenazas.",
    "features.eyebrow": "HECHO PARA JUGAR", "features.title": "Todo empieza<br>con tu <span>instancia.</span>", "features.lead": "Organiza el juego a tu manera. ASTRAWORK mantiene versiones y ajustes a la mano, con una interfaz diseñada para pantallas táctiles.",
    "features.instancesTitle": "Cada mundo,<br>en su lugar.", "features.instancesDesc": "Administra versiones e instalaciones con ajustes independientes para cada instancia.", "features.instancesLabel": "01 / INSTANCIAS", "features.compatLink": "Ver compatibilidad",
    "features.modsTitle": "Elige cómo<br>jugar.", "features.modsDesc": "Configura loaders y administra mods, paquetes de recursos y shaders desde tus instancias.", "features.modsLabel": "02 / MODS", "features.controlsPhoto": "CONTROLES TÁCTILES", "features.realScreenshot": "CAPTURA REAL", "features.controlsLabel": "03 / CONTROLES", "features.controlsAlt": "Controles táctiles de ASTRAWORK con los botones indicados eliminados",
    "features.controlsTitle": "Más controles.<br>Más formas de jugar.", "features.controlsDesc": "Usa controles táctiles personalizables o conecta un mando compatible.",
    "graphics.eyebrow": "GRÁFICOS A TU MANERA", "graphics.title": "Más opciones<br>para <span>tu pantalla.</span>", "graphics.lead": "Elige entre los renderizadores incluidos y ajusta la experiencia a tu dispositivo. MobileGlues viene integrado, sin instalar otra aplicación.", "graphics.builtIn": "MobileGlues integrado", "graphics.compat": "La compatibilidad con shaders depende del dispositivo, el controlador gráfico, el juego y los mods.", "graphics.details": "Detalles de compatibilidad",
    "compat.eyebrow": "TU CONFIGURACIÓN", "compat.title": "Configura. Ajusta.<br><span>Entra a tu mundo.</span>", "compat.lead": "Una base flexible para organizar tu juego en Android.", "compat.versions": "Versiones", "compat.versionsDesc": "Instala y organiza versiones compatibles de Minecraft Java.", "compat.loaders": "Loaders y mods", "compat.loadersDesc": "Administra instalaciones de loaders y el contenido de tus instancias.", "compat.renderers": "Renderizadores", "compat.renderersDesc": "Las opciones gráficas varían según la GPU y la versión del juego.",
    "strow.eyebrow": "STROW LOCAL", "strow.title": "Los errores también<br>pueden dar <span>pistas.</span>", "strow.lead": "Analiza registros sin conexión y consulta causas probables y pasos de diagnóstico integrados en ASTRAWORK.", "strow.privacy": "Tus datos permanecen en tu dispositivo", "strow.go": "Ir a STROW Local",
    "updates.eyebrow": "NOVEDADES DEL PROYECTO", "updates.title": "Desarrollo abierto.<br><span>Seguimos avanzando.</span>", "updates.lead": "Consulta la última versión publicada y las novedades del proyecto ASTRAWORK.", "updates.latestTag": "ÚLTIMA VERSIÓN", "updates.releaseTitle": "ASTRAWORK 2.8.9", "updates.releaseDesc": "Versión actual para Android, con compilaciones ARM64 y ARM32 disponibles en la página oficial de descargas.", "updates.getRelease": "Descargar versión", "updates.siteTag": "SITIO WEB", "updates.siteTitle": "Más formas de seguir el proyecto", "updates.siteDesc": "El sitio ya ofrece español e inglés, notas de versión y un enlace directo a la comunidad de ASTRAWORK en Discord.", "updates.source": "Código del sitio", "updates.virusNote": "Los enlaces de VirusTotal en las tarjetas de descarga corresponden a las versiones 2.8.8; no son análisis de la 2.8.9.",
    "community.eyebrow": "COMUNIDAD ASTRAWORK", "community.title": "Encuentra a tu gente.<br><span>Construyamos juntos.</span>", "community.lead": "Únete al Discord para conocer a otros jugadores, compartir sugerencias y seguir las novedades del proyecto.", "community.join": "Unirme al Discord", "community.discord": "Servidor de Discord", "community.discordDesc": "Chat, anuncios y comunidad", "community.github": "Repositorio del sitio", "community.githubDesc": "Consulta el código del sitio en GitHub",
    "faq.eyebrow": "PREGUNTAS FRECUENTES", "faq.title": "Antes de<br><span>empezar.</span>", "faq.minecraftQ": "¿ASTRAWORK incluye Minecraft?", "faq.minecraftA": "No. ASTRAWORK es un launcher. Los archivos del juego se descargan de fuentes oficiales y necesitas una cuenta con acceso legítimo para jugar.", "faq.shadersQ": "¿Puedo usar shaders en cualquier teléfono?", "faq.shadersA": "La compatibilidad depende de la GPU, el controlador, la versión de Minecraft y los mods instalados. MobileGlues requiere OpenGL ES 3.x y cada shader puede tener requisitos propios.", "faq.mobilegluesQ": "¿Tengo que instalar MobileGlues por separado?", "faq.mobilegluesA": "No para usar el renderizador integrado en ASTRAWORK. El rendimiento gráfico puede variar entre dispositivos.",
    "footer.independent": "ASTRAWORK es un proyecto independiente.", "footer.trademark": "Minecraft es una marca registrada de Mojang Studios y Microsoft.", "footer.backTop": "VOLVER ARRIBA"
  }
};

const languageButton = document.querySelector("#language-toggle");
const supportedLanguages = Object.keys(translations);
const getInitialLanguage = () => {
  try {
    const saved = localStorage.getItem("astrawork-site-language");
    if (supportedLanguages.includes(saved)) return saved;
  } catch (_) { /* Storage may be unavailable in private browsing. */ }
  return (navigator.languages || [navigator.language || "en"]).some((language) => language.toLowerCase().startsWith("es")) ? "es" : "en";
};

const setLanguage = (language) => {
  const selected = supportedLanguages.includes(language) ? language : "en";
  const dictionary = translations[selected];
  document.documentElement.lang = selected;
  document.querySelectorAll("[data-i18n], [data-i18n-html]").forEach((element) => {
    const key = element.dataset.i18n || element.dataset.i18nHtml;
    if (!(key in dictionary)) return;
    if (element.hasAttribute("data-i18n-html")) element.innerHTML = dictionary[key];
    else element.textContent = dictionary[key];
  });
  document.querySelectorAll("[data-i18n-meta]").forEach((element) => {
    const value = dictionary[element.dataset.i18nMeta];
    if (value) element.setAttribute("content", value);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const value = dictionary[element.dataset.i18nAria];
    if (value) element.setAttribute("aria-label", value);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    const value = dictionary[element.dataset.i18nTitle];
    if (value) element.setAttribute("title", value);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const value = dictionary[element.dataset.i18nAlt];
    if (value) element.setAttribute("alt", value);
  });
  if (languageButton) {
    const target = selected === "en" ? "es" : "en";
    languageButton.textContent = target.toUpperCase();
    languageButton.setAttribute("aria-label", dictionary["language.switchTo"]);
    languageButton.setAttribute("title", dictionary["language.switchTo"]);
  }
  try { localStorage.setItem("astrawork-site-language", selected); } catch (_) { /* Language still works for this page view. */ }
};

setLanguage(getInitialLanguage());
languageButton?.addEventListener("click", () => setLanguage(document.documentElement.lang === "es" ? "en" : "es"));

body.classList.add("js-motion");
requestAnimationFrame(() => root.classList.add("is-ready"));

const setMenuOpen = (open) => {
  menuButton?.setAttribute("aria-expanded", String(open));
  menuButton?.setAttribute("aria-label", translations[document.documentElement.lang]?.[open ? "menu.close" : "menu.open"] || (open ? "Close menu" : "Open menu"));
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

