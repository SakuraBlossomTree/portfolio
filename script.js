// =========================================================
//  Portfolio — "Status screen" interactions
// =========================================================
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- project data (single source for the list + detail view) ----------
const PROJECTS = [
  {
    title: "Shapes and Lasers",
    img: "public/images/shapesandlasers.gif",
    desc: "A 2D arcade shooter built from basic shapes, inspired by the likes of Galaga and Touhou bullet hell games.",
    tags: ["Godot", "GDScript"],
    link: "https://github.com/SakuraBlossomTree/shapes-and-lasers"
  },
  {
    title: "Ishitori",
    img: "public/images/Ishitori.jpg",
    contain: true,
    desc: "A React Native app that lets you download anime wallpapers from booru sites.",
    tags: ["React Native", "JavaScript"],
    link: "https://github.com/SakuraBlossomTree/Ishitori"
  },
  {
    title: "Space Rogue",
    img: "public/images/SpaceRouge.gif",
    desc: "A Python/tcod roguelike space trading game built solo. Procedural galaxy generation, an 8-commodity economy, fuel and debt systems, and a procedural mission generator.",
    tags: ["Python", "tcod", "Procedural Generation"],
    link: "https://github.com/SakuraBlossomTree/SpaceRouge"
  },
  {
    title: "bad-apple-ascii-python",
    img: "public/images/bad-apple.gif",
    desc: "The Bad Apple music video rendered in the terminal with ASCII characters. Made in Python.",
    tags: ["Python", "BeautifulSoup"],
    link: "https://github.com/SakuraBlossomTree/bad-apple-ascii-python"
  },
  {
    title: "pl",
    img: "public/images/pl.gif",
    desc: "A Terminal User Interface (TUI) music player built with Python and Rich, featuring YouTube search, local library support, and fuzzy search.",
    tags: ["Python", "Rich", "Web Scraping"],
    link: "https://github.com/SakuraBlossomTree/pl"
  },
  {
    title: "Soundify",
    img: "public/images/Soundify.png",
    contain: true,
    desc: "A (not yet) open-source music client that uses the Piped and JioSaavn APIs for audio sources.",
    tags: ["React Native", "JavaScript"],
    link: "https://github.com/SakuraBlossomTree/Soundify"
  },
  {
    title: "Drunken Goddess Reflux: Android Port",
    img: "public/images/DrunkenGoddessReflux.gif",
    desc: "An unofficial Android port of an Unreal Engine 5 card-and-drinking game, built by reverse engineering the PC release. I decoded its game data, Blueprints and decompiled C++ to recover the round rules, alcohol/bust logic and opponent AI, then re-implemented the game in a new UE 5.8 project and packaged it as an arm64 APK with touch-friendly UI.",
    tags: ["Unreal Engine", "C++", "Reverse Engineering", "Android"],
    link: null
  },
  {
    title: "Persona 3 Portable Overhaul (WIP)",
    img: "public/images/P3POverhaul.gif",
    desc: "A work-in-progress mod that brings Persona 3 Portable closer to Persona 3 FES, with Persona 3 Reload's music and UI style. I decrypted and decompiled the game, built a one-command ISO builder, and swapped in 53 Reload songs and 565 Reload portraits. I redrew the font and menus, and rewrote the pause menu in C as a patch to the game's MIPS code. It also loads walkable 3D rooms converted from FES, such as the dorm, school lobby and Paulownia Mall, which P3P never had.",
    tags: ["Reverse Engineering", "C / MIPS", "Python", "Ghidra", "PPSSPP"],
    link: null
  },
  {
    title: "Red Music Player",
    img: "public/images/RedPlayer.jpg",
    desc: "A self-hosted web player that streams the music library on my homelab server. It has search, a drag-to-reorder queue, artist, album and year filters, repeat, keyboard shortcuts and media keys, and it picks up where you left off after a reload. The backend is a small Flask app in front of Navidrome, with listener limits, cached artwork and an MP3 fallback, running in Docker behind a Cloudflare Tunnel.",
    tags: ["JavaScript", "Flask", "Subsonic API", "Docker", "Cloudflare Tunnel"],
    link: null
  }
];

// ---------- sidebar active state ----------
const sideLinks = [...document.querySelectorAll(".side-nav a")];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    sideLinks.forEach(a => a.classList.toggle("active", a.dataset.section === e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main > section[id]").forEach(s => sectionObserver.observe(s));

// ---------- moon phase HUD ----------
(function moonHud() {
  const now = new Date();
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  document.getElementById("moonDate").textContent = `${now.getMonth() + 1}/${now.getDate()}`;
  document.getElementById("moonDay").textContent = days[now.getDay()];

  const SYNODIC = 29.530588853;
  const knownNew = Date.UTC(2000, 0, 6, 18, 14);
  const age = (((now - knownNew) / 86400000) % SYNODIC + SYNODIC) % SYNODIC;
  const p = age / SYNODIC;                       // 0 = new, 0.5 = full
  const illum = (1 - Math.cos(2 * Math.PI * p)) / 2;

  const names = ["New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous",
                 "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent"];
  document.getElementById("moonPhase").textContent = names[Math.round(p * 8) % 8];

  // slide the shadow disc off the moon to show the lit fraction
  const shift = illum * 100 * (p < 0.5 ? -1 : 1);
  document.getElementById("moonShadow").style.transform = `translateX(${shift}%)`;
})();

// ---------- rotating class/role ----------
(function roles() {
  const el = document.getElementById("role");
  const list = ["Game Developer", "CS Student", "Tool Builder", "Reverse Engineer"];
  if (reduceMotion) return;
  let i = 0;
  setInterval(() => {
    el.classList.add("swap");
    setTimeout(() => {
      i = (i + 1) % list.length;
      el.textContent = list[i];
      el.classList.remove("swap");
    }, 250);
  }, 2600);
})();

// ---------- skill tabs ----------
(function tabs() {
  const buttons = [...document.querySelectorAll(".tabs button")];
  const panels = [...document.querySelectorAll(".skill-list")];
  function show(id) {
    buttons.forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === id)));
    panels.forEach(p => p.classList.toggle("active", p.dataset.panel === id));
  }
  buttons.forEach((b, k) => {
    b.addEventListener("click", () => show(b.dataset.tab));
    b.addEventListener("keydown", e => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const next = buttons[(k + (e.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length];
      next.focus();
      show(next.dataset.tab);
    });
  });
})();

// ---------- project browser ----------
(function projects() {
  const list = document.getElementById("projList");
  const detail = document.getElementById("projDetail");
  const img = document.getElementById("pdImg");
  const media = img.parentElement;
  const idx = document.getElementById("pdIdx");
  const title = document.getElementById("pdTitle");
  const desc = document.getElementById("pdDesc");
  const tags = document.getElementById("pdTags");
  const link = document.getElementById("pdLink");
  let current = 0;

  const buttons = PROJECTS.map((p, k) => {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.innerHTML = `<span class="n">${String(k + 1).padStart(2, "0")}</span><span></span>`;
    b.lastChild.textContent = p.title;
    b.addEventListener("click", () => select(k));
    b.addEventListener("mouseenter", () => { if (window.matchMedia("(hover: hover)").matches) select(k); });
    li.appendChild(b);
    list.appendChild(li);
    return b;
  });

  function select(k) {
    if (k === current && buttons[k].getAttribute("aria-selected") === "true") return;
    current = (k + PROJECTS.length) % PROJECTS.length;
    const p = PROJECTS[current];
    buttons.forEach((b, j) => b.setAttribute("aria-selected", String(j === current)));
    img.src = p.img;
    img.alt = `${p.title} preview`;
    media.classList.toggle("contain", !!p.contain);
    idx.textContent = String(current + 1).padStart(2, "0");
    title.textContent = p.title;
    desc.textContent = p.desc;
    tags.innerHTML = "";
    p.tags.forEach(t => { const li = document.createElement("li"); li.textContent = t; tags.appendChild(li); });
    if (p.link) { link.href = p.link; link.hidden = false; } else { link.hidden = true; }
    detail.classList.remove("swap");
    void detail.offsetWidth;
    detail.classList.add("swap");
  }

  current = -1;
  select(0);

  // arrow keys browse while the projects screen is on screen
  const section = document.getElementById("projects");
  let inView = false;
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; }, { threshold: 0.4 }).observe(section);
  document.addEventListener("keydown", e => {
    if (!inView) return;
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.key === "ArrowDown") { e.preventDefault(); select(current + 1); buttons[current].scrollIntoView({ block: "nearest", inline: "nearest" }); }
    if (e.key === "ArrowUp") { e.preventDefault(); select(current - 1); buttons[current].scrollIntoView({ block: "nearest", inline: "nearest" }); }
  });
})();

// ---------- reveal ----------
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in-view");
    revealObserver.unobserve(e.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
