/* ══ HAKU — agencia.js ══ */

// ── Guard: verificar sesión ────────────────────────────────────────────
const role = sessionStorage.getItem('haku_role');
if (role !== 'agencia') {
  window.location.href = 'login.html';
}

// ── DATA (rutas compartidas) ───────────────────────────────────────────
const ROUTES = [
  { id:0, title:"Valle Sagrado — Maras y Moray", location:"📍 Urubamba, Cusco",
    desc:"Explora las enigmáticas salineras de Maras y los círculos agrícolas de Moray, vestigios vivos de la ingeniería inca en el corazón del Valle Sagrado.",
    img:"https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&q=80",
    badge:"Cultura", filter:"cultura", dist:"35 km", dur:"6–8 h", diff:"Media", rating:"4.8",
    likes:342, tags:["Inca","Salineras","Valle Sagrado","Fotografía"], postedBy:"HAKU", postedAt:"hace 2 h" },
  { id:1, title:"Montaña de 7 Colores", location:"📍 Cusipata, Quispicanchi",
    desc:"Rojo, amarillo, verde, blanco y más: los minerales de la Montaña Arcoíris ofrecen uno de los paisajes más mágicos del Perú.",
    img:"https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=800&q=80",
    badge:"Aventura", filter:"aventura", dist:"7.2 km", dur:"5–6 h", diff:"Alta", rating:"4.9",
    likes:891, tags:["Arcoíris","Trekking","Alta montaña","Viral"], postedBy:"HAKU", postedAt:"hace 5 h" },
  { id:2, title:"Laguna Humantay", location:"📍 Mollepata, Anta",
    desc:"Aguas turquesas de glaciar enmarcadas por nevados eternos. Considerada sagrada y uno de los más impresionantes reflejos de Cusco.",
    img:"https://images.unsplash.com/photo-1531761535209-180857e963b9?w=800&q=80",
    badge:"Naturaleza", filter:"naturaleza", dist:"10 km", dur:"4–5 h", diff:"Media", rating:"4.9",
    likes:1204, tags:["Laguna","Glaciar","Nevado","Sagrada"], postedBy:"HAKU", postedAt:"hace 1 día" },
  { id:3, title:"Camino Inca a Machu Picchu", location:"📍 Km 82, Cusco → Aguas Calientes",
    desc:"El trekking más legendario de América del Sur. Cuatro días atravesando ruinas, bosques nublados y pasos de montaña.",
    img:"https://images.unsplash.com/photo-1445217143695-467124038776?w=800&q=80",
    badge:"Trekking", filter:"trekking", dist:"43 km", dur:"4 días", diff:"Alta", rating:"5.0",
    likes:2879, tags:["Inca Trail","Machu Picchu","Clásico","Patrimonio"], postedBy:"HAKU", postedAt:"hace 2 días" }
];

// ── Agency state ───────────────────────────────────────────────────────
const agencyState = {
  plan: 'basico',          // basico | intermedio | lujo
  planPendingChange: null,
  favorites: new Set(),
  notifications: [],       // solicitudes de pasajeros
  reservas: [],            // solicitudes aceptadas
  currentRouteId: null,
  currentNotifId: null
};

// ── Simulated incoming notifications ──────────────────────────────────
const DEMO_NOTIFICATIONS = [
  { id:'n1', pasajero:'María Quispe', avatar:'👩', ruta:0, personas:3,
    plan:'basico', fecha:'Hoy, 09:15 AM', status:'pendiente',
    miembros:[{nombre:'María Quispe',edad:'32',exp:'intermedio'},{nombre:'Carlos Huanca',edad:'35',exp:'principiante'},{nombre:'Luz Torres',edad:'28',exp:'avanzado'}],
    mensaje:'Queremos hacer el tour este fin de semana, somos 3 adultos.' },
  { id:'n2', pasajero:'Jorge Mamani', avatar:'👨', ruta:1, personas:2,
    plan:'lujo', fecha:'Hoy, 10:42 AM', status:'pendiente',
    miembros:[{nombre:'Jorge Mamani',edad:'45',exp:'avanzado'},{nombre:'Rosa Mamani',edad:'42',exp:'intermedio'}],
    mensaje:'Buscamos una experiencia de lujo para nuestro aniversario.' },
  { id:'n3', pasajero:'Grupo Aventura', avatar:'🏕', ruta:3, personas:6,
    plan:'intermedio', fecha:'Ayer, 03:20 PM', status:'pendiente',
    miembros:[{nombre:'Diego Chura',edad:'27',exp:'avanzado'},{nombre:'Ana León',edad:'24',exp:'intermedio'},{nombre:'Paul Ríos',edad:'30',exp:'avanzado'},{nombre:'Sara Vega',edad:'29',exp:'principiante'},{nombre:'Tomás Paz',edad:'26',exp:'intermedio'},{nombre:'Valeria Cruz',edad:'31',exp:'avanzado'}],
    mensaje:'Grupo de 6 amigos, buscamos tour completo con equipo incluido.' }
];

agencyState.notifications = DEMO_NOTIFICATIONS.map(n => ({...n}));

// ── Helpers ────────────────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2400);
}

function formatLikes(n) {
  return n >= 1000 ? (n/1000).toFixed(1)+'k' : n.toString();
}

const PLAN_LABELS = { basico:'🥉 Básico', intermedio:'🥈 Intermedio', lujo:'🥇 Lujo' };
const PLAN_CLASSES = { basico:'basico', intermedio:'intermedio', lujo:'lujo' };

// ── Navigation ─────────────────────────────────────────────────────────
const navItems = document.querySelectorAll('.nav-item');
const pages    = document.querySelectorAll('.page');

function navigateTo(pageId) {
  pages.forEach(p => p.classList.remove('active'));
  navItems.forEach(n => n.classList.remove('active'));
  const pg = document.getElementById('page-' + pageId);
  const nv = document.getElementById('nav-' + pageId);
  if (pg) pg.classList.add('active');
  if (nv) nv.classList.add('active');
  window.scrollTo(0, 0);

  if (pageId === 'notificaciones') renderNotifications();
  if (pageId === 'reservas')       renderReservas();
}

navItems.forEach(btn => {
  btn.addEventListener('click', () => navigateTo(btn.dataset.page));
});

// ── Hamburger Menu ─────────────────────────────────────────────────────
const hamMenu    = document.getElementById('ham-menu');
const hamOverlay = document.getElementById('ham-overlay');

function openHam() {
  hamMenu.classList.add('open');
  hamOverlay.classList.add('open');
}
function closeHam() {
  hamMenu.classList.remove('open');
  hamOverlay.classList.remove('open');
}

document.getElementById('hamburger-btn').addEventListener('click', openHam);
hamOverlay.addEventListener('click', closeHam);

// Ham nav items
document.querySelectorAll('.ham-nav-item').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ham-nav-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    closeHam();
    navigateTo(btn.dataset.ham);
  });
});

// Logout
document.getElementById('btn-logout').addEventListener('click', () => {
  sessionStorage.clear();
  window.location.href = 'login.html';
});

// ── Plan management ────────────────────────────────────────────────────
function applyPlan(plan) {
  agencyState.plan = plan;
  document.getElementById('plan-bar-name').textContent =
    plan.charAt(0).toUpperCase() + plan.slice(1);
  document.getElementById('agency-plan-display').textContent =
    PLAN_LABELS[plan];
  // Update profile selector
  document.querySelectorAll('.plan-opt').forEach(o => {
    o.classList.toggle('active', o.dataset.plan === plan);
  });
}

// Profile plan selector
document.getElementById('plan-selector').addEventListener('click', function(e) {
  const opt = e.target.closest('.plan-opt');
  if (!opt) return;
  applyPlan(opt.dataset.plan);
  showToast(`✅ Plan cambiado a ${PLAN_LABELS[opt.dataset.plan]}`);
});

// Plan bar upgrade → open modal
document.getElementById('btn-upgrade-plan').addEventListener('click', () => {
  document.getElementById('upgrade-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
});

// Upgrade modal buttons
document.getElementById('upgrade-close').addEventListener('click', () => {
  document.getElementById('upgrade-overlay').classList.remove('open');
  document.body.style.overflow = '';
});
document.getElementById('upgrade-overlay').addEventListener('click', function(e) {
  if (e.target === this) { this.classList.remove('open'); document.body.style.overflow = ''; }
});

document.querySelectorAll('.upc-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const plan = btn.dataset.plan;
    applyPlan(plan);
    document.getElementById('upgrade-overlay').classList.remove('open');
    document.body.style.overflow = '';
    showToast(`🎉 ¡Plan ${PLAN_LABELS[plan]} activado!`);
  });
});

// Save profile
document.getElementById('btn-save-perfil').addEventListener('click', () => {
  const nombre = document.getElementById('p-agencia-nombre').value.trim();
  if (nombre) document.getElementById('agency-name-display').textContent = nombre;
  showToast('✅ Perfil guardado');
});

// ── Notifications badge ────────────────────────────────────────────────
function updateNotifBadge() {
  const pending = agencyState.notifications.filter(n => n.status === 'pendiente').length;
  const badge = document.getElementById('ham-badge');
  const dot   = document.getElementById('nav-notif-dot');
  const dotH  = document.getElementById('agency-notif-dot');
  badge.textContent = pending;
  dot.style.display  = pending > 0 ? 'block' : 'none';
  dotH.style.display = pending > 0 ? 'block' : 'none';
}

// ── Render Notifications ───────────────────────────────────────────────
function renderNotifications() {
  const list = document.getElementById('notif-list');
  list.innerHTML = '';

  if (agencyState.notifications.length === 0) {
    list.innerHTML = `
      <div class="notif-empty">
        <div class="notif-empty-icon">🔔</div>
        <strong>Sin notificaciones nuevas</strong>
        <p>Las solicitudes de pasajeros aparecerán aquí.</p>
      </div>`;
    return;
  }

  agencyState.notifications.forEach(notif => {
    const route = ROUTES[notif.ruta];
    const card = document.createElement('div');
    card.className = 'notif-card' +
      (notif.plan === 'lujo' || notif.plan === 'cotizacion' ? ' cotizacion' : '') +
      (notif.status === 'leida' ? ' leida' : '');
    card.id = 'notif-' + notif.id;

    card.innerHTML = `
      <div class="notif-card-top">
        <div class="notif-avatar">${notif.avatar}</div>
        <div class="notif-info">
          <strong>${notif.pasajero}</strong>
          <span>${notif.fecha}</span>
        </div>
        <span class="notif-plan-chip ${PLAN_CLASSES[notif.plan]}">${PLAN_LABELS[notif.plan]}</span>
      </div>
      <div class="notif-route">📍 ${route.title}</div>
      <div class="notif-meta">👥 ${notif.personas} persona${notif.personas > 1 ? 's' : ''} · "${notif.mensaje}"</div>
      <div class="notif-actions">
        <button class="notif-btn-accept" data-nid="${notif.id}">✅ Aceptar → Reserva</button>
        <button class="notif-btn-contact" data-nid="${notif.id}">💬 Contactar / Cotizar</button>
      </div>
    `;

    // Open detail
    card.addEventListener('click', (e) => {
      if (!e.target.closest('button')) openSolicitudModal(notif.id);
    });

    // Accept
    card.querySelector('.notif-btn-accept').addEventListener('click', (e) => {
      e.stopPropagation();
      acceptNotification(notif.id);
    });

    // Contact/quote
    card.querySelector('.notif-btn-contact').addEventListener('click', (e) => {
      e.stopPropagation();
      contactNotification(notif.id);
    });

    list.appendChild(card);
  });
}

function acceptNotification(nid) {
  const idx = agencyState.notifications.findIndex(n => n.id === nid);
  if (idx === -1) return;
  const notif = agencyState.notifications[idx];
  // Move to reservas
  agencyState.reservas.unshift({ ...notif, reservaId: 'RES-' + Date.now(), status: 'confirmada' });
  agencyState.notifications.splice(idx, 1);
  updateNotifBadge();
  renderNotifications();
  showToast('🎉 ¡Reserva confirmada! Pasajero notificado.');
}

function contactNotification(nid) {
  const notif = agencyState.notifications.find(n => n.id === nid);
  if (!notif) return;
  notif.status = 'leida';
  updateNotifBadge();
  renderNotifications();
  showToast(`💬 Abriendo chat con ${notif.pasajero}…`);
}

// ── Solicitud Detail Modal ─────────────────────────────────────────────
function openSolicitudModal(nid) {
  const notif = agencyState.notifications.find(n => n.id === nid);
  if (!notif) return;
  const route = ROUTES[notif.ruta];

  const body = document.getElementById('solicitud-body');
  body.innerHTML = `
    <p class="sol-title">Solicitud de ${notif.pasajero}</p>
    <span class="notif-plan-chip ${PLAN_CLASSES[notif.plan]}" style="align-self:flex-start">${PLAN_LABELS[notif.plan]}</span>

    <div>
      <p class="sol-section-label">Ruta solicitada</p>
      <div class="sol-detail-box">
        <div class="sol-row"><span>Ruta</span><span>${route.title}</span></div>
        <div class="sol-row"><span>Distancia</span><span>${route.dist}</span></div>
        <div class="sol-row"><span>Duración</span><span>${route.dur}</span></div>
        <div class="sol-row"><span>Dificultad</span><span>${route.diff}</span></div>
      </div>
    </div>

    <div>
      <p class="sol-section-label">Grupo (${notif.personas} personas)</p>
      <div class="sol-member-list">
        ${notif.miembros.map((m,i) => `
          <div class="sol-member">
            <div class="sol-member-num">${i+1}</div>
            <div>
              <strong>${m.nombre}</strong>
              <span style="font-size:12px;color:#757575;display:block">${m.edad} años · ${m.exp}</span>
            </div>
          </div>`).join('')}
      </div>
    </div>

    <div>
      <p class="sol-section-label">Mensaje del pasajero</p>
      <div class="sol-detail-box">
        <p style="font-size:13px;color:#424242;line-height:1.5">"${notif.mensaje}"</p>
      </div>
    </div>

    <div style="display:flex;gap:10px;margin-top:4px">
      <button class="notif-btn-accept" id="sol-accept-${nid}" style="flex:1;padding:14px;border-radius:12px;font-size:14px">
        ✅ Aceptar reserva
      </button>
      <button class="notif-btn-contact" id="sol-contact-${nid}" style="flex:1;padding:14px;border-radius:12px;font-size:14px">
        💬 Contactar
      </button>
    </div>
  `;

  document.getElementById('sol-accept-' + nid).addEventListener('click', () => {
    closeSolicitudModal();
    acceptNotification(nid);
  });
  document.getElementById('sol-contact-' + nid).addEventListener('click', () => {
    closeSolicitudModal();
    contactNotification(nid);
  });

  document.getElementById('solicitud-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeSolicitudModal() {
  document.getElementById('solicitud-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('solicitud-close').addEventListener('click', closeSolicitudModal);
document.getElementById('solicitud-overlay').addEventListener('click', function(e) {
  if (e.target === this) closeSolicitudModal();
});

// ── Render Reservas ────────────────────────────────────────────────────
function renderReservas() {
  const list = document.getElementById('reservas-list');
  list.innerHTML = '';

  if (agencyState.reservas.length === 0) {
    list.innerHTML = `
      <div class="reserva-empty">
        <div style="font-size:52px;margin-bottom:10px">📋</div>
        <strong>Sin reservas todavía</strong>
        <p style="font-size:13px;color:#757575;margin-top:6px">Las solicitudes que aceptes aparecerán aquí como reservas confirmadas.</p>
      </div>`;
    return;
  }

  agencyState.reservas.forEach(res => {
    const route = ROUTES[res.ruta];
    const card = document.createElement('div');
    card.className = 'reserva-card';
    card.innerHTML = `
      <div class="reserva-header">
        <h4>${res.pasajero}</h4>
        <span class="reserva-id">${res.reservaId}</span>
      </div>
      <div class="reserva-body">
        <div class="reserva-row">
          <span>Ruta</span>
          <span>${route.title}</span>
        </div>
        <div class="reserva-row">
          <span>Personas</span>
          <span>${res.personas} pasajero${res.personas > 1 ? 's' : ''}</span>
        </div>
        <div class="reserva-row">
          <span>Plan</span>
          <span class="reserva-plan-chip notif-plan-chip ${PLAN_CLASSES[res.plan]}">${PLAN_LABELS[res.plan]}</span>
        </div>
        <div class="reserva-row">
          <span>Fecha solicitud</span>
          <span>${res.fecha}</span>
        </div>
        <div class="reserva-row" style="margin-top:8px">
          <span style="font-weight:700;color:#00BFA5">Estado</span>
          <span style="font-weight:700;color:#00BFA5">✅ Confirmada</span>
        </div>
      </div>
    `;
    list.appendChild(card);
  });
}

// ── Feed (igual que usuario) ───────────────────────────────────────────
function buildCard(route) {
  const card = document.createElement('article');
  card.className = 'route-card';
  card.dataset.routeId = route.id;
  card.dataset.filter  = route.filter;
  card.innerHTML = `
    <div class="card-haku-header">
      <div class="haku-brand-pill">
        <span class="haku-pill-icon">🏔</span>
        <span class="haku-pill-name">HAKU</span>
        <span class="haku-pill-verified">✓</span>
      </div>
      <div class="card-haku-meta">
        <span>${route.location}</span>
        <span class="card-haku-dot">·</span>
        <span>${route.postedAt}</span>
      </div>
    </div>
    <div class="card-img-wrap" style="cursor:pointer">
      <img src="${route.img}" alt="${route.title}" loading="lazy"/>
      <span class="card-badge">${route.badge}</span>
      <span class="card-diff-badge">${route.diff}</span>
    </div>
    <div class="card-info">
      <div class="card-likes">${formatLikes(route.likes)} me gusta</div>
      <div class="card-title" style="cursor:pointer">${route.title}</div>
      <div class="card-desc">${route.desc.substring(0,90)}…</div>
      <div class="card-meta">
        <span class="card-meta-chip">📏 ${route.dist}</span>
        <span class="card-meta-chip">⏱ ${route.dur}</span>
        <span class="card-rating">⭐ ${route.rating}</span>
      </div>
    </div>
  `;
  card.querySelector('.card-img-wrap').addEventListener('click', () => openModal(route.id));
  card.querySelector('.card-title').addEventListener('click', () => openModal(route.id));
  return card;
}

function renderFeed(filter = 'all') {
  const c = document.getElementById('feed-container');
  c.innerHTML = '';
  const list = filter === 'all' ? ROUTES : ROUTES.filter(r => r.filter === filter);
  list.forEach(r => c.appendChild(buildCard(r)));
}

document.querySelectorAll('.filter-chips .chip').forEach(chip => {
  chip.addEventListener('click', function() {
    document.querySelectorAll('.filter-chips .chip').forEach(c => c.classList.remove('active'));
    this.classList.add('active');
    renderFeed(this.dataset.filter);
  });
});

// ── Modal (read-only for agency) ───────────────────────────────────────
function openModal(id) {
  const r = ROUTES[id];
  agencyState.currentRouteId = id;
  document.getElementById('modal-img').src = r.img;
  document.getElementById('modal-title').textContent = r.title;
  document.getElementById('modal-location').textContent = r.location;
  document.getElementById('modal-dist').textContent = r.dist;
  document.getElementById('modal-dur').textContent = r.dur;
  document.getElementById('modal-diff').textContent = r.diff;
  document.getElementById('modal-rating').textContent = r.rating + ' ⭐';
  document.getElementById('modal-desc').textContent = r.desc;
  document.getElementById('modal-tags').innerHTML =
    r.tags.map(t => `<span class="modal-tag">${t}</span>`).join('');
  document.getElementById('modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-overlay').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});
document.getElementById('modal-heart-btn').addEventListener('click', () => {
  showToast('❤️ Ruta guardada en tu lista');
});

// ── Agency notification bell ───────────────────────────────────────────
document.getElementById('btn-agency-notif').addEventListener('click', () => {
  navigateTo('notificaciones');
});

// ── INIT ──────────────────────────────────────────────────────────────
renderFeed();
updateNotifBadge();
applyPlan(agencyState.plan);

// Simulate incoming notification after 4s
setTimeout(() => {
  showToast('🔔 Nueva solicitud de cotización recibida');
  updateNotifBadge();
}, 4000);
