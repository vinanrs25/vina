const icon = name => `<image href="assets/icon-${name}.png" width="48" height="48"/>`;

const icons = {
  about: icon("profile"),
  projects: icon("projects"),
  tools: icon("tools"),
  journey: icon("journey"),
  achievements: icon("achievements"),
  resume: icon("cv"),
  contact: icon("contact")
};

const iconHTML = key => `<span class="orb"><svg class="pic" viewBox="0 0 48 48" aria-hidden="true">${icons[key]}</svg></span>`;

const folders = projects.map((p, i) =>
  `<button class="tile" data-project="${i}">${iconHTML("projects")}${p.nama}</button>`
).join("");

const apps = [
  ["about", "About Me", `
    <h3>Hi, I'm Vina!</h3>
    <p>I'm a Software Engineering student with an interest in software development and technology. I enjoy learning new things, exploring ideas, and building practical solutions through technology.</p>
    <br>
    <p>You can pop the bubbles too! ^^</p>
  `],

  ["projects", "Projects", `
    <p>Click a folder to open it.</p>
    <div class="grid">${folders}</div>
  `],

  ["tools", "Tools", `
    <p id="story" aria-live="polite">Click an icon.</p>
    <div class="grid">
      ${tools.map((t, i) => `
        <button class="tile" aria-pressed="false" data-tool="${i}">
          <span class="orb" style="--c:#dff6ff">
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@11.0.0/icons/${t.ikon}.svg" alt="">
          </span>
          ${t.nama}
        </button>
      `).join("")}
    </div>
  `],

  ["journey", "Journey", `
    <ul>
      <li>UI/UX Designer, KABIRU (Oct 2026 - Present)</li>
      <li>Commission Chair, HIMARPL (Feb 2026 - Present)</li>
      <li>Community Service, KABIRU (May - Jul 2026)</li>
      <li>Teaching Assistant, UPI (Jan - Jun 2026)</li>
      <li>Commission Staff, HIMARPL (Feb - Dec 2025)</li>
    </ul>
  `],

  ["achievements", "Achievements", `
    <ul>
      <li>BESTI Scholarship, Bandung Regency (2026)</li>
      <li>Semifinalist, Business Plan, Techtonic 2.0 UI (2025)</li>
      <li>Finalist, UI/UX, Sevent 9.0 Telkom University (2025)</li>
      <li>Finalist, UI/UX, Recursion 1.0 Unhas (2025)</li>
      <li>Top 10, Bandung Regency Innovation Competition (2025)</li>
      <li>Perintis Learning Camp Scholarship (2023)</li>
    </ul>
  `],

  ["resume", "Resume", `
    <p>Download a copy of my resume.</p>
    <a class="gel" href="assets/CV_Vina_Nur_Nisa.pdf" download>Download Resume (PDF)</a>
  `],

  ["contact", "Contact", `
    <p>Get in touch.</p>
    <a class="gel" href="mailto:vinanurnisa25@gmail.com">Email</a>
    <a class="gel" href="https://github.com/vinanrs25">GitHub</a>
    <a class="gel" href="https://www.linkedin.com/in/vina-nur-nisa-602462382">LinkedIn</a>
  `]
];

let topLayer = 10, poppedCount = 0;

const $ = s => document.querySelector(s);

const createWindow = (id, title, content) =>
  $("#windows").insertAdjacentHTML("beforeend", `
    <section class="win" id="${id}">
      <div class="bar">
        <span>${title}</span>
        <button aria-label="Close">✕</button>
      </div>
      <div class="body">${content}</div>
    </section>
  `);

apps.forEach(([id, title, content]) => {
  $("#icons").insertAdjacentHTML("beforeend", `
    <button class="icon" data-open="${id}">${iconHTML(id)}${title}</button>
  `);
  createWindow(id, title, content);
});

projects.forEach((p, i) => {
  createWindow("project-" + i, p.nama, `
    <h3>${p.nama}</h3>
    <p>${p.isi}</p>
    ${p.link ? `<a class="gel" href="${p.link}">View project</a>` : ""}
  `);
});

const openWindow = win => {
  win.style.left = win.style.top = win.style.translate = "";
  win.classList.add("open");
  win.style.zIndex = ++topLayer;
};

document.addEventListener("click", e => {
  const appButton = e.target.closest("[data-open]");
  const projectButton = e.target.closest("[data-project]");
  const toolButton = e.target.closest("[data-tool]");

  if (appButton) openWindow(document.getElementById(appButton.dataset.open));
  if (projectButton) openWindow(document.getElementById("project-" + projectButton.dataset.project));

  if (e.target.matches(".bar button")) {
    e.target.closest(".win").classList.remove("open");
  }

  if (toolButton) {
    document.querySelectorAll("[data-tool]").forEach(b =>
      b.setAttribute("aria-pressed", b === toolButton)
    );
    const tool = tools[toolButton.dataset.tool];
    $("#story").textContent = `${tool.nama}: ${tool.cerita}`;
  }
});

document.querySelectorAll(".win").forEach(win => {
  win.addEventListener("pointerdown", () => win.style.zIndex = ++topLayer);

  const bar = win.querySelector(".bar");

  bar.onpointerdown = e => {
    if (e.target.tagName === "BUTTON" || innerWidth <= 640 || document.body.classList.contains("ringkas")) return;

    const box = win.getBoundingClientRect(), dx = e.clientX - box.left, dy = e.clientY - box.top;

    bar.setPointerCapture(e.pointerId);

    bar.onpointermove = m => {
      win.style.translate = "none";
      win.style.left = Math.min(Math.max(0, m.clientX - dx), innerWidth - 80) + "px";
      win.style.top = Math.min(Math.max(0, m.clientY - dy), innerHeight - 100) + "px";
    };

    bar.onpointerup = bar.onpointercancel = () => bar.onpointermove = null;
  };
});

document.addEventListener("pointerdown", e => {
  const bubble = e.target.closest(".bubble");
  if (!bubble) return;

  bubble.classList.add("popped");
  $("#say").textContent = `Pop! Bubbles popped: ${++poppedCount}`;
  setTimeout(() => bubble.classList.remove("popped"), 1500);
});

for (let i = 0; i < 12; i++) {
  const size = 20 + Math.random() * 45;

  document.body.insertAdjacentHTML("afterbegin", `
    <i class="bubble" style="left:${Math.random() * 95}vw;width:${size}px;height:${size}px;animation-duration:${12 + Math.random() * 14}s;animation-delay:-${Math.random() * 20}s"></i>
  `);
}

$("#mode").textContent = "Simple view";
$("#mode").onclick = e =>
  e.target.textContent = document.body.classList.toggle("ringkas")
    ? "Back to desktop"
    : "Simple view";

const updateClock = () => $("#clock").textContent = new Date().toLocaleTimeString("en-GB", {
  hour: "2-digit",
  minute: "2-digit"
});

updateClock();
setInterval(updateClock, 10000);

const updateTaskbar = () => {
  $("#tabs").innerHTML = [...document.querySelectorAll(".win.open")]
    .map(w => `<button data-open="${w.id}">${w.querySelector(".bar span").textContent}</button>`)
    .join("");
};

new MutationObserver(updateTaskbar).observe($("#windows"), {
  subtree: true,
  attributeFilter: ["class"]
});

$("#menu").innerHTML = "<b>Vina Nur Nisa</b>" +
  apps.map(([id, title]) => `<button data-open="${id}">${title}</button>`).join("");

document.addEventListener("click", e => {
  const show = !!e.target.closest("#start") && !$("#menu").classList.contains("open");
  $("#menu").classList.toggle("open", show);
  $("#start").setAttribute("aria-expanded", show);
});

const messages = [
  "Check out my projects.",
  "I like testing apps.",
  "You can pop the bubbles.",
  "Say hi in Contact."
];

let messageIndex = 0;

$("#say").textContent = "Hi, click me.";
$("#pc").setAttribute("aria-label", "Say hi to the computer");
$("#pc").onclick = () => $("#say").textContent = messages[messageIndex++ % messages.length];

openWindow($("#about"));