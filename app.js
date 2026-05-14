/* ══ HAKU — app.js ══ */

// ── Auth helpers ────────────────────────────────────────────────────────
function isLoggedIn() {
  return !!sessionStorage.getItem('haku_role');
}

// ── Header auth area ───────────────────────────────────────────────────
(function renderHeaderAuth() {
  const area = document.getElementById('header-auth-area');
  if (!area) return;
  if (isLoggedIn()) {
    const name = sessionStorage.getItem('haku_name') || 'Usuario';
    area.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px">
        <div class="avatar" style="cursor:pointer;position:relative">
          <img src="https://i.pravatar.cc/40?img=12" alt="${name}" title="${name}" />
        </div>
        <button class="icon-btn" id="btn-logout-user" aria-label="Cerrar sesión" title="Salir" style="font-size:16px">🚪</button>
      </div>`;
    document.getElementById('btn-logout-user').addEventListener('click', function() {
      sessionStorage.clear();
      window.location.href = 'index.html';
    });
  } else {
    area.innerHTML = `
      <button class="btn-header-login" onclick="window.location.href='login.html'">
        Iniciar sesión
      </button>`;
  }
})();

// ── Auth Wall Modal ──────────────────────────────────────────────────────
// Injects the modal once into the DOM
(function injectAuthWall() {
  const el = document.createElement('div');
  el.id = 'auth-wall-overlay';
  el.innerHTML = `
    <div class="auth-wall-card" id="auth-wall-card">
      <div class="auth-wall-hero">
        <span class="auth-wall-emoji">🏔</span>
        <h2>¡Únete a HAKU!</h2>
        <p>Crea una cuenta o inicia sesión para dar likes, guardar rutas y reservar aventuras.</p>
      </div>
      <div class="auth-wall-actions">
        <button class="auth-wall-btn-primary" onclick="window.location.href='login.html?view=register'">
          Crear cuenta
        </button>
        <button class="auth-wall-btn-google" onclick="window.location.href='login.html'">
          <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.36-8.16 2.36-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
          Continuar con Google
        </button>
        <button class="auth-wall-btn-outline" onclick="window.location.href='login.html?view=login'">
          ¿Ya tienes cuenta? Inicia sesión
        </button>
      </div>
      <button class="auth-wall-close" id="auth-wall-close" aria-label="Cerrar">✕</button>
    </div>
  `;
  document.body.appendChild(el);
  el.addEventListener('click', function(e) { if (e.target === el) closeAuthWall(); });
  document.getElementById('auth-wall-close').addEventListener('click', closeAuthWall);
})();

function openAuthWall() {
  document.getElementById('auth-wall-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeAuthWall() {
  document.getElementById('auth-wall-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Guard: runs before any interaction
function requireAuth(action) {
  if (isLoggedIn()) { action(); }
  else { openAuthWall(); }
}

// ── DATA ──────────────────────────────────────────────────────────────
const ROUTES = [
  {
    id: 0,
    title: "Valle Sagrado — Maras y Moray",
    location: "📍 Urubamba, Cusco",
    desc: "Explora las enigmáticas salineras de Maras y los círculos agrícolas de Moray, vestigios vivos de la ingeniería inca en el corazón del Valle Sagrado.",
    img: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&q=80",
    badge: "Cultura",
    filter: "cultura",
    dist: "35 km",
    dur: "6–8 h",
    diff: "Media",
    rating: "4.8",
    likes: 342,
    tags: ["Inca", "Salineras", "Valle Sagrado", "Fotografía"],
    postedBy: "HAKU", postedAt: "hace 2 h",
    lat: 22, lng: 38
  },
  {
    id: 1,
    title: "Montaña de 7 Colores",
    location: "📍 Cusipata, Quispicanchi",
    desc: "Vivirrojo, amarillo, verde, blanco y más: los minerales de la Montaña Arcoíris ofrecen uno de los paisajes más mágicos y virales del Perú.",
    img: "https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=800&q=80",
    badge: "Aventura",
    filter: "aventura",
    dist: "7.2 km",
    dur: "5–6 h",
    diff: "Alta",
    rating: "4.9",
    likes: 891,
    tags: ["Arcoíris", "Trekking", "Alta montaña", "Viral"],
    postedBy: "HAKU", postedAt: "hace 5 h",
    lat: 55, lng: 25
  },
  {
    id: 2,
    title: "Laguna Humantay",
    location: "📍 Mollepata, Anta",
    desc: "Aguas turquesas de glaciar enmarcadas por nevados eternos. La Laguna Humantay es considerada sagrada y su reflejo es una de las imágenes más impresionantes de Cusco.",
    img: "https://images.unsplash.com/photo-1531761535209-180857e963b9?w=800&q=80",
    badge: "Naturaleza",
    filter: "naturaleza",
    dist: "10 km",
    dur: "4–5 h",
    diff: "Media",
    rating: "4.9",
    likes: 1204,
    tags: ["Laguna", "Glaciar", "Nevado", "Sagrada"],
    postedBy: "HAKU", postedAt: "hace 1 día",
    lat: 70, lng: 55
  },
  {
    id: 3,
    title: "Camino Inca a Machu Picchu",
    location: "📍 Km 82, Cusco → Aguas Calientes",
    desc: "El trekking más legendario de América del Sur. Cuatro días atravesando ruinas, bosques nublados y pasos de montaña hasta llegar a la Puerta del Sol con Machu Picchu al fondo.",
    img: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&q=80",
    badge: "Trekking",
    filter: "trekking",
    dist: "43 km",
    dur: "4 días",
    diff: "Alta",
    rating: "5.0",
    likes: 2879,
    tags: ["Inca Trail", "Machu Picchu", "Clásico", "Patrimonio"],
    postedBy: "HAKU", postedAt: "hace 2 días",
    lat: 38, lng: 65
  }
];

// ── GALLERY DATA ──────────────────────────────────────────────────────
const GALLERY_ITEMS = [
  { id:0, type:"foto",  filter:"paisajes", img:"https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=600&q=80", title:"Machu Picchu al amanecer", user:"@carlos_q", avatar:"https://i.pravatar.cc/32?img=8",  likes:412, tall:true  },
  { id:1, type:"video", filter:"paisajes", img:"https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=600&q=80", title:"Montaña de 7 Colores",     user:"@ana_lucia", avatar:"https://i.pravatar.cc/32?img=5",  likes:987, tall:false },
  { id:2, type:"foto",  filter:"cultura",  img:"https://images.unsplash.com/photo-1530519729491-aea5b51d1ee1?w=600&q=80", title:"Mercado de Pisac",          user:"@lupita_t",  avatar:"https://i.pravatar.cc/32?img=15", likes:230, tall:false },
  { id:3, type:"foto",  filter:"paisajes", img:"https://images.unsplash.com/photo-1526392060635-9d6019884377?w=600&q=80", title:"Laguna Humantay turquesa",  user:"@diego_c",   avatar:"https://i.pravatar.cc/32?img=22", likes:1540,tall:true  },
  { id:4, type:"video", filter:"cultura",  img:"https://images.unsplash.com/photo-1445217143695-467124038776?w=600&q=80", title:"Camino Inca entre nubes",   user:"@ana_lucia", avatar:"https://i.pravatar.cc/32?img=5",  likes:672, tall:false },
  { id:5, type:"foto",  filter:"paisajes", img:"https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=600&q=80", title:"Nevado Ausangate",          user:"@carlos_q", avatar:"https://i.pravatar.cc/32?img=8",  likes:318, tall:false },
  { id:6, type:"foto",  filter:"cultura",  img:"https://images.unsplash.com/photo-1563387852576-964bc31b73af?w=600&q=80", title:"Salineras de Maras",        user:"@lupita_t",  avatar:"https://i.pravatar.cc/32?img=15", likes:895, tall:true  },
  { id:7, type:"video", filter:"paisajes", img:"https://images.unsplash.com/photo-1531761535209-180857e963b9?w=600&q=80", title:"Sunrise en Humantay",       user:"@diego_c",   avatar:"https://i.pravatar.cc/32?img=22", likes:2100,tall:false },
  { id:8, type:"foto",  filter:"cultura",  img:"https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&q=80", title:"Cusco colonial",            user:"@carlos_q", avatar:"https://i.pravatar.cc/32?img=8",  likes:540, tall:false },
  { id:9, type:"foto",  filter:"paisajes", img:"https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80", title:"Valle entre montañas",      user:"@ana_lucia", avatar:"https://i.pravatar.cc/32?img=5",  likes:762, tall:true  }
];

// Specific images per route for variety
const ROUTE_IMAGES = [
  "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&q=80",
  "https://images.unsplash.com/photo-1531761535209-180857e963b9?w=800&q=80",
  "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&q=80",
  "https://images.unsplash.com/photo-1445217143695-467124038776?w=800&q=80"
];
ROUTES.forEach((r, i) => { r.img = ROUTE_IMAGES[i]; });

const EVENTS = [
  {
    id: 0, day: "28", month: "Abr",
    tag: "tour", tagLabel: "Tour",
    title: "Tour Guiado: Valle Sagrado Completo",
    desc: "Visita Pisac, Ollantaytambo y Moray con guía experto incluido.",
    loc: "📍 Cusco centro", time: "🕗 7:00 AM", spots: "🎟 12 lugares",
    img: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=300&q=70"
  },
  {
    id: 1, day: "03", month: "May",
    tag: "festival", tagLabel: "Festival",
    title: "Qoyllur Riti — Fiesta del Nevado",
    desc: "Peregrinación andina ancestral al nevado Sinakara. Danzas, música y espiritualidad.",
    loc: "📍 Ocongate", time: "🕗 Toda la noche", spots: "🎟 Libre acceso",
    img: "https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=300&q=70"
  },
  {
    id: 2, day: "10", month: "May",
    tag: "taller", tagLabel: "Taller",
    title: "Fotografía de Naturaleza en Humantay",
    desc: "Taller fotográfico al amanecer en la laguna turquesa con profesional.",
    loc: "📍 Laguna Humantay", time: "🕔 4:30 AM", spots: "🎟 8 cupos",
    img: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=300&q=70"
  },
  {
    id: 3, day: "17", month: "May",
    tag: "tour", tagLabel: "Tour",
    title: "Trekking Clásico: Camino Inca 4D",
    desc: "El legendario Inca Trail completo con campamentos, cocinero y porteadores.",
    loc: "📍 Km 82 — Machu Picchu", time: "🕗 5:00 AM", spots: "🎟 16 cupos",
    img: "https://images.unsplash.com/photo-1445217143695-467124038776?w=300&q=70"
  }
];

// ── STATE ─────────────────────────────────────────────────────────────
const state = {
  favorites: new Set(),
  likes: {},       // routeId -> like count
  liked: new Set(), // routeIds user has liked
  bookmarked: new Set(), // routeIds bookmarked
  currentFilter: "all",
  currentEventFilter: "todos",
  currentRouteId: null
};

// init like counts
ROUTES.forEach(r => { state.likes[r.id] = r.likes; });

// ── HELPERS ───────────────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

function formatLikes(n) {
  return n >= 1000 ? (n / 1000).toFixed(1) + "k" : n.toString();
}

// ── NAVIGATION ────────────────────────────────────────────────────────
const navItems = document.querySelectorAll(".nav-item");
const pages = document.querySelectorAll(".page");

function navigateTo(pageId) {
  pages.forEach(p => p.classList.remove("active"));
  navItems.forEach(n => n.classList.remove("active"));
  document.getElementById("page-" + pageId).classList.add("active");
  document.getElementById("nav-" + pageId).classList.add("active");
  window.scrollTo(0, 0);
  if (pageId === "favoritas") renderFavorites();
}

navItems.forEach(btn => {
  btn.addEventListener("click", () => navigateTo(btn.dataset.page));
});

document.getElementById("btn-go-inicio")?.addEventListener("click", () => navigateTo("inicio"));

// ── RENDER FEED ───────────────────────────────────────────────────────
function buildCard(route) {
  const isBookmarked = state.bookmarked.has(route.id);
  const card = document.createElement("article");
  card.className = "route-card new-design";
  card.dataset.routeId = route.id;
  card.dataset.filter = route.filter;
  card.innerHTML = `
    <img class="new-card-bg" src="${route.img}" alt="${route.title}" loading="lazy"/>
    <div class="new-card-overlay"></div>
    <div class="new-card-content">
      <div class="new-card-top">
        <div class="new-card-rating">
          <span class="rating-star">★</span> ${route.rating}
        </div>
        <button class="new-card-bookmark bookmark-btn ${isBookmarked ? "saved" : ""}" data-id="${route.id}" id="bookmark-${route.id}" aria-label="Guardar">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="${isBookmarked ? "#FFB74D" : "none"}" stroke="${isBookmarked ? "#FFB74D" : "#FFB74D"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
        </button>
      </div>
      <div class="new-card-bottom">
        <div class="new-card-text">
          <h3 class="new-card-title">${route.title}</h3>
          <p class="new-card-location">
            <img src="https://flagcdn.com/24x18/pe.png" alt="Peru Flag" class="flag-icon"/>
            ${route.location.replace('📍 ', '')}
          </p>
        </div>
        <button class="new-card-arrow" aria-label="Ver ruta">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFB74D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </button>
      </div>
    </div>
  `;

  // Bookmark button toggle
  card.querySelector(".bookmark-btn").addEventListener("click", function(e) {
    e.stopPropagation();
    toggleFavorite(route.id, this);
  });

  // Clicking anywhere on the card opens the modal
  card.addEventListener("click", () => openModal(route.id));

  return card;
}

function renderFeed(filter = "all") {
  const container = document.getElementById("feed-container");
  container.innerHTML = "";
  const filtered = filter === "all" ? ROUTES : ROUTES.filter(r => r.filter === filter);
  filtered.forEach(r => container.appendChild(buildCard(r)));
}

// ── LIKE TOGGLE ───────────────────────────────────────────────────────
function toggleLike(id, btn) {
  requireAuth(() => {
    const isLiked = state.liked.has(id);
    if (isLiked) {
      state.liked.delete(id);
      state.likes[id]--;
    } else {
      state.liked.add(id);
      state.likes[id]++;
    }
    const nowLiked = state.liked.has(id);
    const svg = btn.querySelector("svg");
    svg.setAttribute("fill", nowLiked ? "var(--action)" : "none");
    svg.setAttribute("stroke", nowLiked ? "var(--action)" : "currentColor");
    btn.classList.toggle("liked", nowLiked);
    const label = document.getElementById(`likes-label-${id}`);
    if (label) label.textContent = `${formatLikes(state.likes[id])} me gusta`;
  });
}

// ── FAVORITE TOGGLE ───────────────────────────────────────────────────
function toggleFavorite(id, btn, fromModal = false) {
  if (!isLoggedIn()) { openAuthWall(); return; }
  const isSaved = state.favorites.has(id);
  if (isSaved) {
    state.favorites.delete(id);
    state.bookmarked.delete(id);
    showToast("Ruta eliminada de favoritas");
  } else {
    state.favorites.add(id);
    state.bookmarked.add(id);
    showToast("❤️ Guardada en Favoritas");
  }
  updateFavBadge();
  updateFavCount();

  // Update bookmark button in feed
  const feedBtn = document.getElementById(`bookmark-${id}`);
  if (feedBtn) {
    const nowSaved = state.favorites.has(id);
    feedBtn.querySelector("svg").setAttribute("fill", nowSaved ? "#FFB74D" : "none");
    feedBtn.querySelector("svg").setAttribute("stroke", "#FFB74D");
    feedBtn.classList.toggle("saved", nowSaved);
  }

  // Update modal heart if open
  if (state.currentRouteId === id) {
    updateModalHeart(id);
  }

  if (document.getElementById("page-favoritas").classList.contains("active")) {
    renderFavorites();
  }
}

function updateFavBadge() {
  const badge = document.getElementById("fav-badge");
  const count = state.favorites.size;
  badge.textContent = count;
  badge.style.display = count > 0 ? "flex" : "none";
}

function updateFavCount() {
  const el = document.getElementById("fav-count-text");
  const n = state.favorites.size;
  el.textContent = `${n} ruta${n !== 1 ? "s" : ""} guardada${n !== 1 ? "s" : ""}`;
}

// ── FAVORITES PAGE ────────────────────────────────────────────────────
function renderFavorites() {
  const grid = document.getElementById("fav-grid");
  const empty = document.getElementById("fav-empty");
  updateFavCount();
  if (state.favorites.size === 0) {
    empty.style.display = "flex";
    grid.style.display = "none";
    return;
  }
  empty.style.display = "none";
  grid.style.display = "grid";
  grid.innerHTML = "";
  ROUTES.filter(r => state.favorites.has(r.id)).forEach(route => {
    const card = document.createElement("div");
    card.className = "fav-mini-card";
    card.innerHTML = `
      <div class="fav-mini-img"><img src="${route.img}" alt="${route.title}" loading="lazy"/></div>
      <div class="fav-mini-body">
        <strong>${route.title}</strong>
        <span>${route.location}</span>
        <button class="fav-mini-remove" data-id="${route.id}" aria-label="Quitar">❤️</button>
      </div>
    `;
    card.querySelector(".fav-mini-img").addEventListener("click", () => openModal(route.id));
    card.querySelector("strong").addEventListener("click", () => openModal(route.id));
    card.querySelector(".fav-mini-remove").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(route.id, null);
    });
    grid.appendChild(card);
  });
}

// ── FILTER CHIPS ──────────────────────────────────────────────────────
document.querySelectorAll(".filter-chips .chip").forEach(chip => {
  chip.addEventListener("click", function() {
    document.querySelectorAll(".filter-chips .chip").forEach(c => c.classList.remove("active"));
    this.classList.add("active");
    state.currentFilter = this.dataset.filter;
    renderFeed(state.currentFilter);
  });
});

document.querySelectorAll(".eventos-filter .chip").forEach(chip => {
  chip.addEventListener("click", function() {
    document.querySelectorAll(".eventos-filter .chip").forEach(c => c.classList.remove("active"));
    this.classList.add("active");
    state.currentEventFilter = this.dataset.efilter;
    renderEventos(state.currentEventFilter);
  });
});

document.querySelectorAll(".galeria-filter .chip").forEach(chip => {
  chip.addEventListener("click", function() {
    document.querySelectorAll(".galeria-filter .chip").forEach(c => c.classList.remove("active"));
    this.classList.add("active");
    renderGallery(this.dataset.gfilter);
  });
});

// ── EVENTOS ───────────────────────────────────────────────────────────
function renderEventos(filter = "todos") {
  const container = document.getElementById("eventos-list");
  container.innerHTML = "";
  const filtered = filter === "todos" ? EVENTS : EVENTS.filter(e => e.tag === filter);
  if (filtered.length === 0) {
    container.innerHTML = `<p style="color:var(--text);text-align:center;padding:32px">No hay eventos en esta categoría.</p>`;
    return;
  }
  filtered.forEach(ev => {
    const card = document.createElement("div");
    card.className = "evento-card";
    card.innerHTML = `
      <div class="evento-date-col">
        <div class="evento-day">${ev.day}</div>
        <div class="evento-month">${ev.month}</div>
      </div>
      <div class="evento-body">
        <span class="evento-tag">${ev.tagLabel}</span>
        <h3>${ev.title}</h3>
        <p>${ev.desc}</p>
        <div class="evento-meta">
          <span>${ev.loc}</span>
          <span>${ev.time}</span>
          <span>${ev.spots}</span>
        </div>
      </div>
      <div class="evento-img">
        <img src="${ev.img}" alt="${ev.title}" loading="lazy"/>
      </div>
    `;
    card.addEventListener("click", () => showToast("📅 Evento guardado en tu agenda"));
    container.appendChild(card);
  });
}

// ── MAP ───────────────────────────────────────────────────────────────
function renderMapList() {
  const container = document.getElementById("map-route-list");
  container.innerHTML = "<h3>Rutas en el mapa</h3>";
  ROUTES.forEach(route => {
    const card = document.createElement("div");
    card.className = "map-mini-card";
    card.innerHTML = `
      <div class="map-mini-img"><img src="${route.img}" alt="${route.title}" loading="lazy"/></div>
      <div class="map-mini-info">
        <strong>${route.title}</strong>
        <span>${route.location} · ${route.dist}</span>
      </div>
      <span class="map-mini-arrow">›</span>
    `;
    card.addEventListener("click", () => openMapPopup(route.id));
    container.appendChild(card);
  });
}

function openMapPopup(id) {
  const route = ROUTES[id];
  document.getElementById("popup-img").src = route.img;
  document.getElementById("popup-name").textContent = route.title;
  document.getElementById("popup-desc").textContent = route.desc.substring(0, 70) + "…";
  document.getElementById("popup-dist").textContent = "📏 " + route.dist;
  document.getElementById("popup-diff").textContent = "📈 " + route.diff;
  document.getElementById("popup-go").onclick = () => { closeMapPopup(); openModal(id); };
  document.getElementById("map-popup").classList.add("open");
}

function closeMapPopup() {
  document.getElementById("map-popup").classList.remove("open");
}

document.getElementById("popup-close").addEventListener("click", closeMapPopup);

document.querySelectorAll(".map-pin").forEach(pin => {
  pin.addEventListener("click", () => openMapPopup(parseInt(pin.dataset.route)));
});

// ── MODAL ─────────────────────────────────────────────────────────────
function openModal(id) {
  const route = ROUTES[id];
  state.currentRouteId = id;
  document.getElementById("modal-img").src = route.img;
  document.getElementById("modal-title").textContent = route.title;
  document.getElementById("modal-location").textContent = route.location;
  document.getElementById("modal-dist").textContent = route.dist;
  document.getElementById("modal-dur").textContent = route.dur;
  document.getElementById("modal-diff").textContent = route.diff;
  document.getElementById("modal-rating").textContent = route.rating + " ⭐";
  document.getElementById("modal-desc").textContent = route.desc;
  const tagsEl = document.getElementById("modal-tags");
  tagsEl.innerHTML = route.tags.map(t => `<span class="modal-tag">${t}</span>`).join("");
  updateModalHeart(id);
  document.getElementById("modal-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function updateModalHeart(id) {
  const btn = document.getElementById("modal-heart-btn");
  const isSaved = state.favorites.has(id);
  btn.textContent = "";
  btn.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="${isSaved ? "#fff" : "none"}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
    ${isSaved ? "Guardada ✓" : "Guardar ruta"}
  `;
  btn.classList.toggle("saved-state", isSaved);
}

function closeModal() {
  document.getElementById("modal-overlay").classList.remove("open");
  document.body.style.overflow = "";
  state.currentRouteId = null;
}

document.getElementById("modal-close").addEventListener("click", closeModal);
document.getElementById("modal-overlay").addEventListener("click", function(e) {
  if (e.target === this) closeModal();
});
document.getElementById("modal-heart-btn").addEventListener("click", () => {
  if (state.currentRouteId !== null) toggleFavorite(state.currentRouteId, null, true);
});
document.getElementById("modal-share-btn").addEventListener("click", () => {
  showToast("🔗 Link copiado al portapapeles");
});

// ── SEARCH ────────────────────────────────────────────────────────────
document.getElementById("btn-search").addEventListener("click", () => {
  document.getElementById("search-overlay").classList.add("open");
  setTimeout(() => document.getElementById("search-input").focus(), 100);
});
document.getElementById("search-close").addEventListener("click", () => {
  document.getElementById("search-overlay").classList.remove("open");
  document.getElementById("search-input").value = "";
  document.getElementById("search-results").innerHTML = "";
});

document.getElementById("search-input").addEventListener("input", function() {
  const q = this.value.toLowerCase().trim();
  const results = document.getElementById("search-results");
  if (!q) { results.innerHTML = ""; return; }
  const matches = ROUTES.filter(r =>
    r.title.toLowerCase().includes(q) ||
    r.desc.toLowerCase().includes(q) ||
    r.badge.toLowerCase().includes(q)
  );
  if (matches.length === 0) {
    results.innerHTML = `<p style="padding:20px;text-align:center;color:var(--text)">Sin resultados para "${q}"</p>`;
    return;
  }
  results.innerHTML = "";
  matches.forEach(route => {
    const item = document.createElement("div");
    item.className = "search-result-item";
    item.innerHTML = `
      <img src="${route.img}" alt="${route.title}"/>
      <div>
        <h4>${route.title}</h4>
        <p>${route.location} · ${route.dist}</p>
      </div>
    `;
    item.addEventListener("click", () => {
      document.getElementById("search-overlay").classList.remove("open");
      document.getElementById("search-input").value = "";
      results.innerHTML = "";
      openModal(route.id);
    });
    results.appendChild(item);
  });
});

// ── GALLERY ───────────────────────────────────────────────────────────
function renderGallery(filter = "todo") {
  const grid = document.getElementById("galeria-grid");
  grid.innerHTML = "";
  const items = filter === "todo" ? GALLERY_ITEMS
    : filter === "fotos"  ? GALLERY_ITEMS.filter(i => i.type === "foto")
    : filter === "videos" ? GALLERY_ITEMS.filter(i => i.type === "video")
    : GALLERY_ITEMS.filter(i => i.filter === filter);

  // Split into two columns
  const col1 = document.createElement("div");
  col1.className = "galeria-col";
  const col2 = document.createElement("div");
  col2.className = "galeria-col";

  items.forEach((item, idx) => {
    const card = document.createElement("div");
    card.className = "galeria-card" + (item.tall ? " tall" : "");
    card.innerHTML = `
      <div class="galeria-img-wrap">
        <img src="${item.img}" alt="${item.title}" loading="lazy"/>
        ${item.type === "video" ? '<div class="galeria-play"><svg width="22" height="22" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg></div>' : ""}
        <div class="galeria-overlay">
          <div class="galeria-overlay-user">
            <img src="${item.avatar}" alt="${item.user}"/>
            <span>${item.user}</span>
          </div>
          <button class="galeria-like-btn" data-gid="${item.id}" aria-label="Me gusta">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            <span class="glikes-${item.id}">${formatLikes(item.likes)}</span>
          </button>
        </div>
      </div>
      <p class="galeria-title">${item.title}</p>
    `;
    card.querySelector(".galeria-like-btn").addEventListener("click", function(e) {
      e.stopPropagation();
      requireAuth(() => {
        item.likes++;
        this.querySelector(".glikes-" + item.id).textContent = formatLikes(item.likes);
        this.querySelector("svg").setAttribute("fill", "#FF7043");
        this.querySelector("svg").setAttribute("stroke", "#FF7043");
        showToast("❤️ " + item.likes + " me gusta");
      });
    });
    if (idx % 2 === 0) col1.appendChild(card);
    else col2.appendChild(card);
  });

  grid.appendChild(col1);
  grid.appendChild(col2);
}

// ── INIT ──────────────────────────────────────────────────────────────
renderFeed();
renderEventos();
renderMapList();
renderGallery();
updateFavBadge();
updateFavCount();

// ══════════════════════════════════════════════════════════════════════
// ME INTERESA — full logic
// ══════════════════════════════════════════════════════════════════════

// State for interest flow
const interestState = {
  routeId: null,
  name: "",
  experience: "",
  goingSolo: null,  // "si" | "no"
  groupCount: 2,
  groups: {}  // routeId -> [{id, name, leader, members, emoji}]
};

const EMOJIS = ["🏔","🌄","🗺️","⛺","🧗","🌿","🏕","🌊","🦅","🌺"];
function randEmoji(){ return EMOJIS[Math.floor(Math.random() * EMOJIS.length)]; }

// ── Open / Close interest overlay ─────────────────────────────────────
function openInterestOverlay(routeId) {
  interestState.routeId = routeId;
  const route = ROUTES[routeId];
  // Reset step 1 fields
  document.getElementById("i-name").value = "";
  document.getElementById("interest-route-name").textContent = route.title;
  document.querySelectorAll(".iselect-btn").forEach(b => b.classList.remove("selected"));
  interestState.experience = "";
  interestState.goingSolo = null;
  // Show step 1
  showInterestStep("1");
  document.getElementById("interest-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeInterestOverlay() {
  document.getElementById("interest-overlay").classList.remove("open");
  document.body.style.overflow = "";
}

function showInterestStep(stepId) {
  document.querySelectorAll(".interest-step").forEach(s => s.classList.remove("active"));
  document.getElementById("istep-" + stepId).classList.add("active");
}

// ── STEP 1 — select buttons ───────────────────────────────────────────
document.getElementById("i-exp-group").addEventListener("click", function(e) {
  const btn = e.target.closest(".iselect-btn");
  if (!btn) return;
  this.querySelectorAll(".iselect-btn").forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");
  interestState.experience = btn.dataset.val;
});

document.getElementById("i-solo-group").addEventListener("click", function(e) {
  const btn = e.target.closest(".iselect-btn");
  if (!btn) return;
  this.querySelectorAll(".iselect-btn").forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");
  interestState.goingSolo = btn.dataset.val;
});

document.getElementById("istep1-next").addEventListener("click", () => {
  const name = document.getElementById("i-name").value.trim();
  if (!name) { showToast("✏️ Por favor ingresa tu nombre"); return; }
  if (!interestState.experience) { showToast("🥾 Selecciona tu nivel de experiencia"); return; }
  if (!interestState.goingSolo) { showToast("❓ ¿Irás solo/a o en grupo?"); return; }
  interestState.name = name;

  if (interestState.goingSolo === "si") {
    showInterestStep("2a");  // pregunta si quiere unirse a grupo
  } else {
    // No va solo → pedir datos del grupo
    interestState.groupCount = 2;
    updateGroupCountUI();
    showInterestStep("2c");
  }
});

// ── STEP 2A — ¿unirse a grupo? ────────────────────────────────────────
document.getElementById("btn-join-group").addEventListener("click", () => {
  renderGroupsList();
  showInterestStep("2b");
});

document.getElementById("btn-no-group").addEventListener("click", () => {
  // Va solo, no quiere grupo → éxito simple
  document.getElementById("success-title").textContent = "¡Registrado!";
  document.getElementById("success-msg").textContent =
    `${interestState.name}, hemos guardado tu interés en "${ROUTES[interestState.routeId].title}". ¡Prepárate para la aventura!`;
  showInterestStep("3");
});

// ── STEP 2B — grupos list / crear ─────────────────────────────────────
function renderGroupsList() {
  const rid = interestState.routeId;
  const route = ROUTES[rid];
  document.getElementById("istep2b-routename").textContent = route.title;
  const container = document.getElementById("groups-list-container");
  container.innerHTML = "";
  const groups = interestState.groups[rid] || [];

  if (groups.length === 0) {
    container.innerHTML = `
      <div class="no-groups-msg">
        <div style="font-size:40px;margin-bottom:8px">🏕️</div>
        <strong>Aún no hay grupos para esta ruta</strong><br>
        ¡Sé el primero en crear uno!
      </div>`;
  } else {
    groups.forEach(g => {
      const card = document.createElement("div");
      card.className = "group-card";
      card.innerHTML = `
        <div class="group-card-avatar">${g.emoji}</div>
        <div class="group-card-info">
          <strong>${g.name}</strong>
          <span>Líder: ${g.leader} · ${g.members} integrante${g.members !== 1 ? "s" : ""}</span>
        </div>
        <button class="group-card-join" data-gid="${g.id}">UNIRME</button>
      `;
      card.querySelector(".group-card-join").addEventListener("click", (e) => {
        e.stopPropagation();
        g.members++;
        document.getElementById("success-title").textContent = "¡Te uniste!";
        document.getElementById("success-msg").textContent =
          `Te uniste al grupo "${g.name}" para la ruta "${route.title}". ¡Buena aventura, ${interestState.name}!`;
        showInterestStep("3");
        updateGroupStory(rid, g);
      });
      container.appendChild(card);
    });
  }
}

document.getElementById("btn-create-group").addEventListener("click", () => {
  const rid = interestState.routeId;
  const route = ROUTES[rid];
  if (!interestState.groups[rid]) interestState.groups[rid] = [];
  const newGroup = {
    id: Date.now(),
    name: `Grupo ${route.title.split("—")[0].trim()} #${interestState.groups[rid].length + 1}`,
    leader: interestState.name,
    members: 1,
    emoji: randEmoji()
  };
  interestState.groups[rid].push(newGroup);
  // Push group story to stories bar
  addGroupStory(rid, newGroup);
  document.getElementById("success-title").textContent = "¡Grupo creado!";
  document.getElementById("success-msg").textContent =
    `Creaste "${newGroup.name}" para "${route.title}". Tu grupo aparece en la sección de Grupos. ¡Otros viajeros podrán unirse!`;
  showInterestStep("3");
});

// ── STEP 2C — grupo datos (no va solo) ───────────────────────────────
function updateGroupCountUI() {
  document.getElementById("group-count").textContent = interestState.groupCount;
  buildMemberForms(interestState.groupCount);
}

function buildMemberForms(count) {
  const container = document.getElementById("group-members-form");
  container.innerHTML = "";
  for (let i = 1; i <= count; i++) {
    const label = i === 1 ? "(Tú)" : `Persona ${i}`;
    const div = document.createElement("div");
    div.className = "member-form-item";
    div.innerHTML = `
      <div class="member-form-label">Integrante ${i} ${label}</div>
      <input type="text" class="ifield" id="m-name-${i}" placeholder="Nombre completo"
        ${i === 1 ? `value="${interestState.name}"` : ""} />
      <div class="member-form-row">
        <input type="number" class="ifield" id="m-age-${i}" placeholder="Edad" min="5" max="99"/>
        <select class="ifield" id="m-exp-${i}">
          <option value="">Experiencia</option>
          <option value="principiante">🌱 Principiante</option>
          <option value="intermedio">🥾 Intermedio</option>
          <option value="avanzado">🏔 Avanzado</option>
        </select>
      </div>
    `;
    container.appendChild(div);
  }
}

document.getElementById("btn-minus").addEventListener("click", () => {
  if (interestState.groupCount > 2) {
    interestState.groupCount--;
    updateGroupCountUI();
  }
});
document.getElementById("btn-plus").addEventListener("click", () => {
  if (interestState.groupCount < 12) {
    interestState.groupCount++;
    updateGroupCountUI();
  }
});

document.getElementById("btn-send-agency").addEventListener("click", () => {
  // Validate leader name
  const leaderName = document.getElementById("m-name-1")?.value.trim();
  if (!leaderName) { showToast("✏️ Completa el nombre del primer integrante"); return; }
  // Go to plan-picker step
  interestState.selectedPlan = null;
  document.querySelectorAll(".plan-pick-btn").forEach(b => b.classList.remove("selected"));
  document.getElementById("agency-results-section").style.display = "none";
  document.getElementById("agency-results-list").innerHTML = "";
  showInterestStep("2d");
});

// ── STEP 2D — Plan picker + agency matching ────────────────────────────
// Demo agencies database
const DEMO_AGENCIES = [
  { id:"a1", name:"Cusco Tours Pro",   plan:"basico",     emoji:"🏕", rating:"4.7", tours:120, desc:"Tours estándar con guías locales certificados." },
  { id:"a2", name:"Andes Explorer",    plan:"intermedio", emoji:"🧗", rating:"4.8", tours:85,  desc:"Experiencias personalizadas con equipo de primera." },
  { id:"a3", name:"Inca Luxury Travel",plan:"lujo",       emoji:"🥇", rating:"5.0", tours:60,  desc:"Servicio premium todo incluido, hotel 5 estrellas." },
  { id:"a4", name:"Ruta Andina",       plan:"basico",     emoji:"🌄", rating:"4.5", tours:200, desc:"La agencia más económica con buenas referencias." },
  { id:"a5", name:"Summit Peru",       plan:"intermedio", emoji:"⛺", rating:"4.9", tours:95,  desc:"Especialistas en trekking y aventura en Cusco." },
  { id:"a6", name:"Elite Cusco VIP",   plan:"lujo",       emoji:"✨", rating:"4.9", tours:40,  desc:"Experiencias de lujo con servicio dedicado 24/7." }
];

// Plan includes lower tiers: lujo sees all; intermedio sees basico+intermedio; basico sees only basico
function getMatchingAgencies(plan) {
  if (plan === "lujo")       return DEMO_AGENCIES;
  if (plan === "intermedio") return DEMO_AGENCIES.filter(a => a.plan === "basico" || a.plan === "intermedio");
  return DEMO_AGENCIES.filter(a => a.plan === "basico");
}

const PLAN_LABELS_USER = { basico:"🥉 Básico", intermedio:"🥈 Intermedio", lujo:"🥇 Lujo" };

function renderAgencyResults(plan) {
  const section = document.getElementById("agency-results-section");
  const list    = document.getElementById("agency-results-list");
  list.innerHTML = "";
  const matches = getMatchingAgencies(plan);

  if (matches.length === 0) {
    list.innerHTML = `<p style="color:var(--text);text-align:center;padding:16px">No hay agencias disponibles para este plan.</p>`;
    section.style.display = "block";
    return;
  }

  matches.forEach(ag => {
    const card = document.createElement("div");
    card.className = "agency-card";
    card.innerHTML = `
      <div class="agency-card-top">
        <div class="agency-card-avatar">${ag.emoji}</div>
        <div class="agency-card-info">
          <strong>${ag.name}</strong>
          <span>${ag.desc}</span>
          <div class="agency-card-rating">⭐ ${ag.rating} · ${ag.tours} tours realizados</div>
        </div>
        <span class="agency-card-plan ${ag.plan}">${PLAN_LABELS_USER[ag.plan]}</span>
      </div>
      <button class="agency-contact-btn" data-aid="${ag.id}">
        📩 Contactar a ${ag.name}
      </button>
    `;
    card.querySelector(".agency-contact-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      document.getElementById("success-title").textContent = "¡Solicitud enviada! 🎉";
      document.getElementById("success-msg").textContent =
        `Tu solicitud para "${ROUTES[interestState.routeId].title}" fue enviada a ${ag.name} (${PLAN_LABELS_USER[ag.plan]}). ¡Te contactarán en breve!`;
      showInterestStep("3");
      setTimeout(() => showToast("📩 " + ag.name + " recibirá tu solicitud"), 500);
    });
    list.appendChild(card);
  });
  section.style.display = "block";
}

document.getElementById("plan-pick-group").addEventListener("click", function(e) {
  const btn = e.target.closest(".plan-pick-btn");
  if (!btn) return;
  document.querySelectorAll(".plan-pick-btn").forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");
  interestState.selectedPlan = btn.dataset.plan;
  renderAgencyResults(btn.dataset.plan);
});


// ── STEP 3 — done ─────────────────────────────────────────────────────
document.getElementById("btn-interest-done").addEventListener("click", () => {
  closeInterestOverlay();
});

// ── Back buttons ──────────────────────────────────────────────────────
document.querySelectorAll(".interest-back").forEach(btn => {
  btn.addEventListener("click", () => {
    showInterestStep(btn.dataset.back);
  });
});

// ── Close ─────────────────────────────────────────────────────────────
document.getElementById("interest-close").addEventListener("click", closeInterestOverlay);
document.getElementById("interest-overlay").addEventListener("click", function(e) {
  if (e.target === this) closeInterestOverlay();
});

// ── Open from modal button ─────────────────────────────────────────────
document.getElementById("modal-interest-btn").addEventListener("click", () => {
  if (state.currentRouteId !== null) {
    requireAuth(() => openInterestOverlay(state.currentRouteId));
  }
});

// ── Group Stories ─────────────────────────────────────────────────────
function addGroupStory(routeId, group) {
  const bar = document.querySelector(".stories-bar");
  const route = ROUTES[routeId];
  const story = document.createElement("div");
  story.className = "story group-story";
  story.dataset.groupId = group.id;
  story.innerHTML = `
    <div class="story-avatar" style="background:linear-gradient(135deg,#FF7043,#FFC107)">
      <div class="story-avatar-inner">${group.emoji}</div>
    </div>
    <div class="story-join-badge">UNIRME</div>
    <span>${route.title.split("—")[0].trim().split(" ").slice(0,2).join(" ")}</span>
  `;
  story.addEventListener("click", () => {
    openGroupStoryModal(routeId, group);
  });
  bar.appendChild(story);
}

function updateGroupStory(routeId, group) {
  // Refresh count if story already exists — just show toast
  showToast(`✅ ¡Te uniste al grupo! ${group.members} integrantes`);
}

function openGroupStoryModal(routeId, group) {
  const route = ROUTES[routeId];
  // Show a quick info toast and open the group list step
  interestState.routeId = routeId;
  renderGroupsList();
  document.getElementById("interest-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
  showInterestStep("2b");
}

