/* ==========================================================
   api.js · Capa de datos del panel de gerentes
   ----------------------------------------------------------
   USE_MOCK: true  -> usa los datos de ejemplo de abajo (sin servidor)
   USE_MOCK: false -> pide los empleados a la API (servidor Node + MongoDB)
                      GET /api/empleados       -> [ {empleado}, ... ]
                      GET /api/empleados/:id   -> {empleado}

   Campos de un empleado (los mismos de la tabla / colección "empleados"):
     id_empleado, nombre_empleado, apellido_empleado, cargo, telefono_empleado
   ========================================================== */

const CONFIG = {
  // Abierto con doble clic (file://) usa datos de ejemplo; desde el servidor (http://localhost:3000) usa MongoDB.
  // Para forzarlo: true = ejemplo | false = MongoDB.
  USE_MOCK: location.protocol === 'file:',
  BASE_URL: '/api',
};

const MOCK = {
  managers: [
    { id: 1, nombres: 'Carlos',  apellidos: 'Mendoza Ríos',  cargo: 'Gerente general' },
    { id: 2, nombres: 'Lucía',   apellidos: 'Paredes Vega',  cargo: 'Administradora' },
    { id: 3, nombres: 'Rodrigo', apellidos: 'Salas Cueva',   cargo: 'Gerente de local' },
  ],
  employees: [
    { id_empleado: 'E001',  nombre_empleado: 'Pedro',    apellido_empleado: 'Martinez',     cargo: 'Cajero',        telefono_empleado: '999111222' },
    { id_empleado: 'E002',  nombre_empleado: 'Lucia',    apellido_empleado: 'Fernandez',    cargo: 'Mesera',        telefono_empleado: '988222333' },
    { id_empleado: 'E003',  nombre_empleado: 'Jorge',    apellido_empleado: 'Castillo',     cargo: 'Administrador', telefono_empleado: '977333444' },
    { id_empleado: 'EDEMO', nombre_empleado: 'Empleado', apellido_empleado: 'Demostracion', cargo: 'Atencion',      telefono_empleado: '000000000' },
  ],
};

/* Convierte un documento de MongoDB (o fila de PostgreSQL) al formato del panel. */
const normalizar = (r) => ({
  ...r,
  id: r.id ?? r.id_empleado ?? r._id,
  nombres: r.nombres ?? r.nombre_empleado,
  apellidos: r.apellidos ?? r.apellido_empleado,
  telefono: r.telefono ?? r.telefono_empleado,
});

async function http(ruta) {
  const res = await fetch(CONFIG.BASE_URL + ruta, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error('Error ' + res.status + ' al consultar ' + ruta);
  return res.json();
}

const pausa = (ms) => new Promise((r) => setTimeout(r, ms));

const API = {
  // Los gerentes siguen siendo de ejemplo (por ahora solo los empleados vienen de MongoDB).
  async getManagers() {
    return MOCK.managers.map((m) => ({ ...m }));
  },
  async getEmployees() {
    if (CONFIG.USE_MOCK) { await pausa(250); return MOCK.employees.map(normalizar); }
    return (await http('/empleados')).map(normalizar);
  },
  async getEmployee(id) {
    if (CONFIG.USE_MOCK) {
      await pausa(80);
      const e = MOCK.employees.map(normalizar).find((x) => String(x.id) === String(id));
      if (!e) throw new Error('Empleado no encontrado');
      return e;
    }
    return normalizar(await http('/empleados/' + encodeURIComponent(id)));
  },
};
