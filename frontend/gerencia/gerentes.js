/* ==========================================================
   gerentes.js · lógica del panel (depende de api.js)
   ========================================================== */
const $ = (s) => document.querySelector(s);


const state = { manager: null, employees: [], cargo: 'Todos', q: '' };
let lastFocus = null;

/* ---------- utilidades ---------- */
const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const iniciales = (p) => ((p.nombres?.[0] || '') + (p.apellidos?.[0] || '')).toUpperCase();
function avatarHTML(empleado) {
  const ruta = empleado.foto_url ?? '';
  const esFotoLocal = /^\.\.\/img\/empleados\/[A-Za-z0-9_-]+\.png$/.test(ruta);

  return esFotoLocal
    ? `<img class="avatar-foto" src="${esc(ruta)}" alt="">`
    : esc(iniciales(empleado));
}
const nombreCorto = (e) => e.nombres + ' ' + e.apellidos.split(' ')[0];
const dato = (v) => (v == null || v === '' ? '—' : v);
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function saludo() {
  const h = new Date().getHours();
  return h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches';
}

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.id);
  toast.id = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ---------- gerente en sesión ---------- */

function renderSub() {
  const g = state.manager;
  if (!g) return;
  const n = state.employees.length;
  $('#welcomeSub').textContent = n
    ? g.cargo + ' · Tienes ' + n + ' empleados a tu cargo. Toca una tarjeta para ver su ficha.'
    : g.cargo + ' · Cargando tu equipo…';
}

function grupoCargo(cargo) {
  switch (norm(String(cargo ?? '').trim())) {
    case 'administrador':
    case 'administradora':
      return 'Administración';
    case 'mesero':
    case 'mesera':
      return 'Servicio de mesa';
    case 'cajero':
    case 'cajera':
      return 'Caja';
    case 'atencion':
    case 'atencion al cliente':
      return 'Atención al cliente';
    default:
      return cargo || 'Sin cargo';
  }
}

/* ---------- filtros (por cargo, sacados de los datos) ---------- */
const cargos = () => [...new Set(state.employees.map((e) => grupoCargo(e.cargo)).filter(Boolean))].sort();

function renderFilters() {
  $('#filters').innerHTML = ['Todos', ...cargos()]
    .map((c) => '<button class="chip" role="tab" type="button" data-cargo="' + esc(c) + '" aria-selected="' + (c === state.cargo) + '">' +
      (c === 'Todos' ? 'Todo el equipo' : esc(c)) + '</button>')
    .join('');
}

function visibles() {
  const q = norm(state.q.trim());
  return state.employees.filter((e) => {
    if (state.cargo !== 'Todos' && grupoCargo(e.cargo) !== state.cargo) return false;
    if (!q) return true;
    return norm([e.nombres, e.apellidos, e.cargo, e.id, e.telefono].join(' ')).includes(q);
  });
}

/* ---------- tarjetas: id, nombre, apellido, cargo, teléfono ---------- */
function cardHTML(e, i) {
  return (
    '<button class="card" type="button" data-id="' + esc(e.id) + '" style="animation-delay:' + Math.min(i, 8) * 40 + 'ms">' +
    '<span class="avatar" aria-hidden="true">' + avatarHTML(e) + '</span>' +
    '<span class="card-body">' +
    '<span class="card-name" style="display:block">' + esc(e.nombres + ' ' + e.apellidos) + '</span>' +
    '<span class="card-role" style="display:block">' + esc(e.cargo) + '</span>' +
    '<span class="card-meta">' +
    '<span class="card-role">' + esc(dato(e.telefono)) + ' · ' + esc(e.id) + '</span>' +
    '<span class="card-cta">Ver ficha</span>' +
    '</span>' +
    '</span>' +
    '</button>'
  );
}

function renderGrid() {
  const grid = $('#grid');
  const lista = visibles();
  grid.innerHTML = lista.length
    ? lista.map(cardHTML).join('')
    : '<div class="empty">No encontramos empleados con ese filtro.</div>';
}

function renderSkeleton() {
  $('#grid').innerHTML = Array.from({ length: 6 }, () => '<div class="skeleton"></div>').join('');
}

/* ---------- panel lateral ---------- */
function renderPanel() {
  const t = state.employees;
  $('#cargoList').innerHTML = cargos()
    .map((c) => '<li><span>' + esc(c) + '</span><b>' + t.filter((e) => grupoCargo(e.cargo) === c).length + '</b></li>')
    .join('');
  $('#totalCount').textContent = t.length;
}

/* ---------- ventana flotante ---------- */
function abrirModal(id, trigger) {
  lastFocus = trigger || document.activeElement;
  const e = state.employees.find((empleado) => String(empleado.id) === String(id));
  if (!e) return;

  $('#mAvatar').innerHTML = avatarHTML(e);
  $('#mName').textContent = e.nombres + ' ' + e.apellidos;
  $('#mRole').textContent = e.cargo;

  const fila = (k, v) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>';
  $('#mInfo').innerHTML =
    fila('ID de empleado', esc(dato(e.id))) +
    fila('Cargo', esc(dato(e.cargo))) +
    fila('Nombre', esc(dato(e.nombres))) +
    fila('Apellido', esc(dato(e.apellidos))) +
    fila('Teléfono', esc(dato(e.telefono))) +
    fila('Biografía', esc(dato(e.biografia))) +
    fila('Funciones', esc(dato(e.descripcion)));

  $('#editBtn').dataset.id = e.id;
  const modal = $('#modal');
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  modal.querySelector('.modal-x').focus();
}

function cerrarModal() {
  const modal = $('#modal');
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}

/* ---------- eventos ---------- */
function bind() {
  $('#logoutBtn').addEventListener('click', async () => {
  try {
    await API.cerrarSesion();
    window.location.replace('../login.html');
  } catch (error) {
    toast(error.message);
  }
});
  $('#filters').addEventListener('click', (ev) => {
    const btn = ev.target.closest('.chip');
    if (!btn) return;
    state.cargo = btn.dataset.cargo;
    renderFilters();
    renderGrid();
  });

  $('#search').addEventListener('input', (ev) => {
    state.q = ev.target.value;
    renderGrid();
  });

  $('#grid').addEventListener('click', (ev) => {
    const card = ev.target.closest('.card');
    if (card) abrirModal(card.dataset.id, card);
  });

  $('#modal').addEventListener('click', (ev) => {
    if (ev.target.closest('[data-close]')) cerrarModal();
  });

  document.addEventListener('keydown', (ev) => {
    const modal = $('#modal');
    if (modal.hidden) return;
    if (ev.key === 'Escape') return cerrarModal();
    if (ev.key === 'Tab') { // mantiene el foco dentro de la ventana
      const f = [...modal.querySelectorAll('button')].filter((b) => !b.disabled);
      const first = f[0], last = f[f.length - 1];
      if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
      else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
    }
  });

  $('#editBtn').addEventListener('click', () => toast('Edición disponible cuando se conecte la base de datos.'));
  $('#addBtn').addEventListener('click', () => toast('Alta de empleados disponible cuando se conecte la base de datos.'));
}

/* ---------- inicio ---------- */
async function init() {
  bind();
  renderSkeleton();

  try {
    const { gerente, empleados } = await API.getEquipo();

    state.manager = { ...gerente, cargo: 'Gerencia' };
    state.employees = empleados;

    $('#managerName').textContent = `${gerente.nombres} ${gerente.apellidos}`;
    $('#managerAvatar').textContent = iniciales(gerente);
    $('#welcome').textContent = `${saludo()}, ${gerente.nombres}.`;

    renderSub();
    renderFilters();
    renderPanel();
    renderGrid();
  } catch (error) {
    if (error.estado === 401) {
      window.location.replace('../login.html');
      return;
    }

    $('#grid').textContent = '';
    if (error.estado === 403) {
      $('#welcomeSub').textContent = 'Esta sección está reservada a gerencia.';
      return;
    }

    console.error(error);
    $('#welcomeSub').textContent = 'No pudimos cargar el equipo.';
  }
}

document.addEventListener('DOMContentLoaded', init);
