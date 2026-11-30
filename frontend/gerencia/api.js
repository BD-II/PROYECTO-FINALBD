const API_GERENCIA = "http://127.0.0.1:8080/api/gerencia";

const normalizar = (fila) => ({
  ...fila,
  id: fila.id_empleado,
  nombres: fila.nombre_empleado,
  apellidos: fila.apellido_empleado,
  telefono: fila.telefono_empleado,
});

const API = {
  async getEquipo() {
    const respuesta = await fetch(`${API_GERENCIA}/empleados`, {
      credentials: "include",
      headers: { Accept: "application/json" },
    });

    if (!respuesta.ok) {
      const error = new Error("No se pudo consultar el equipo.");
      error.estado = respuesta.status;
      throw error;
    }

    const datos = await respuesta.json();

    return {
      gerente: normalizar(datos.gerente),
      empleados: datos.empleados.map(normalizar),
    };
  },
  async cerrarSesion() {
  const respuesta = await fetch(`${API_GERENCIA}/../logout`, {
    method: 'POST',
    credentials: 'include',
  });

  if (!respuesta.ok && respuesta.status !== 401) {
    throw new Error('No se pudo cerrar la sesión.');
  }
},
};