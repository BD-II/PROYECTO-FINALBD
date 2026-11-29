/* ==========================================================
   gerentes.js · lógica del panel (depende de api.js)
   ========================================================== */
const $ = (s) => document.querySelector(s);


const state = { managers: [], manager: null, employees: [], cargo: 'Todos', q: '' };
let lastFocus = null;

/* ---------- utilidades ---------- */
const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const iniciales = (p) => ((p.nombres?.[0] || '') + (p.apellidos?.[0] || '')).toUpperCase();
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
function setManager(id) {
  state.manager = state.managers.find((m) => String(m.id) === String(id)) || state.managers[0];
  try { localStorage.setItem('gerenteId', state.manager.id); } catch (_) {}
  const g = state.manager;
  $('#managerSelect').value = g.id;
  $('#managerAvatar').textContent = iniciales(g);
  $('#welcome').innerHTML = esc(saludo()) + ', <em>' + esc(g.nombres) + '</em>.';
  renderSub();
}

function renderSub() {
  const g = state.manager;
  if (!g) return;
  const n = state.employees.length;
  $('#welcomeSub').textContent = n
    ? g.cargo + ' · Tienes ' + n + ' empleados a tu cargo. Toca una tarjeta para ver su ficha.'
    : g.cargo + ' · Cargando tu equipo…';
}

/* ---------- filtros (por cargo, sacados de los datos) ---------- */
const cargos = () => [...new Set(state.employees.map((e) => e.cargo).filter(Boolean))].sort();

function renderFilters() {
  $('#filters').innerHTML = ['Todos', ...cargos()]
    .map((c) => '<button class="chip" role="tab" type="button" data-cargo="' + esc(c) + '" aria-selected="' + (c === state.cargo) + '">' +
      (c === 'Todos' ? 'Todo el equipo' : esc(c)) + '</button>')
    .join('');
}

function visibles() {
  const q = norm(state.q.trim());
  return state.employees.filter((e) => {
    if (state.cargo !== 'Todos' && e.cargo !== state.cargo) return false;
    if (!q) return true;
    return norm([e.nombres, e.apellidos, e.cargo, e.id, e.telefono].join(' ')).includes(q);
  });
}

/* ---------- tarjetas: id, nombre, apellido, cargo, teléfono ---------- */
function cardHTML(e, i) {
  return (
    '<button class="card" type="button" data-id="' + esc(e.id) + '" style="animation-delay:' + Math.min(i, 8) * 40 + 'ms">' +
      '<span class="avatar" aria-hidden="true">' + esc(iniciales(e)) + '</span>' +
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
    .map((c) => '<li><span>' + esc(c) + '</span><b>' + t.filter((e) => e.cargo === c).length + '</b></li>')
    .join('');
  $('#totalCount').textContent = t.length;
}

/* ---------- ventana flotante ---------- */
async function abrirModal(id, trigger) {
  lastFocus = trigger || document.activeElement;
  let e = state.employees.find((x) => String(x.id) === String(id));
  try {
    e = await API.getEmployee(id); // en producción trae la ficha completa
  } catch (err) {
    if (!e) return toast('No se pudo cargar al empleado.');
  }

  $('#mAvatar').textContent = iniciales(e);
  $('#mName').textContent = e.nombres + ' ' + e.apellidos;
  $('#mRole').textContent = e.cargo;

  const fila = (k, v) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>';
  $('#mInfo').innerHTML =
    fila('ID de empleado', esc(dato(e.id))) +
    fila('Cargo', esc(dato(e.cargo))) +
    fila('Nombre', esc(dato(e.nombres))) +
    fila('Apellido', esc(dato(e.apellidos))) +
    fila('Teléfono', esc(dato(e.telefono)));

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

  $('#managerSelect').addEventListener('change', (ev) => setManager(ev.target.value));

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
    state.managers = await API.getManagers();
    $('#managerSelect').innerHTML = state.managers
      .map((m) => '<option value="' + esc(m.id) + '">' + esc(m.nombres + ' ' + m.apellidos.split(' ')[0]) + '</option>')
      .join('');
    let guardado = null;
    try { guardado = localStorage.getItem('gerenteId'); } catch (_) {}
    setManager(guardado);

    state.employees = await API.getEmployees();
    renderSub();
    renderFilters();
    renderPanel();
    renderGrid();
  } catch (err) {
    console.error(err);
    $('#grid').innerHTML = '<div class="empty">No pudimos cargar al equipo. Revisa la conexión con el servidor.</div>';
    $('#welcomeSub').textContent = 'Ocurrió un problema al cargar los datos.';
  }
}

document.addEventListener('DOMContentLoaded', init);
