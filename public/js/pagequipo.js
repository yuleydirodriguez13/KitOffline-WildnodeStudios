
const TEAM = [
  {
    nombre: "Yuleydi Rodriguez",
    rol: "Fundador · Full Stack Developer",
    bio: "Lidera la arquitectura de la PWA y la integración con Laravel.",
  },
  {
    nombre: "Eduardo Ramirez",
    rol: "UI / UX Designer",
    bio: "Diseña la experiencia de usuario y mantiene la coherencia visual con la paleta Euzoo.",
  },
  {
    nombre: "Esther Cruz",
    rol: "Backend Developer",
    bio: "Construye la API y la lógica de datos que alimentará la app en próximas fases.",
  }
];

function getIniciales(nombre) {
  return nombre
    .split(" ")
    .map(parte => parte[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function crearTarjetaMiembro(persona, index) {
  const lado = index % 2 === 0 ? "member--left" : "member--right";

  const article = document.createElement("article");
  article.className = `member ${lado}`;

  const avatarHTML = persona.img
    ? `<img src="${persona.img}" alt="${persona.nombre}" class="avatar-img">`
    : getIniciales(persona.nombre);

  article.innerHTML = `
    <span class="connector"></span>
    <span class="node-dot"></span>
    <div class="card">
      <div class="avatar">${avatarHTML}</div>
      <h3 class="card-name">${persona.nombre}</h3>
      <p class="card-role">${persona.rol}</p>
      <p class="card-bio">${persona.bio}</p>
      <div class="socials">
        ${persona.github ? `<a href="${persona.github}" target="_blank" rel="noopener">GitHub</a>` : ""}
        ${persona.linkedin ? `<a href="${persona.linkedin}" target="_blank" rel="noopener">LinkedIn</a>` : ""}
      </div>
    </div>
  `;

  return article;
}

function renderEquipo() {
  const contenedor = document.getElementById("team-list");
  if (!contenedor) return;

  TEAM.forEach((persona, index) => {
    contenedor.appendChild(crearTarjetaMiembro(persona, index));
  });
}

function iniciarAnimacionTronco() {
  const seccion = document.getElementById("team-timeline");
  if (!seccion) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        seccion.classList.add("in-view");
        observer.disconnect();
      }
    });
  }, { threshold: 0.15 });

  observer.observe(seccion);
}

function pintarAnio() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  renderEquipo();
  iniciarAnimacionTronco();
  pintarAnio();
});