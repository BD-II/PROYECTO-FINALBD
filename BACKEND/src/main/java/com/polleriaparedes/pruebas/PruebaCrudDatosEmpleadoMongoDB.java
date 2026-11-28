
package com.polleriaparedes.pruebas;

import com.polleriaparedes.config.ConexionMongoDB;
import com.polleriaparedes.dao.mongo.DatosEmpleadoDAO;
import org.bson.Document;

import java.util.Date;

public class PruebaCrudDatosEmpleadoMongoDB {

    public static void main(String[] args) {

        ConexionMongoDB conexion = new ConexionMongoDB();

        String codigo = "TEST_MONGO_001";
        boolean creado = false;

        try {
            var bd = conexion.getBaseDatos();

            System.out.println("BASE DE DATOS: " + bd.getName());

            DatosEmpleadoDAO dao = new DatosEmpleadoDAO(bd);

            // Evitar modificar un documento de otra prueba.
            if (dao.buscarPerfil(codigo) != null) {
                System.out.println("El documento de prueba ya existe.");
                System.out.println("No se realizaron modificaciones.");
                return;
            }

            // CREATE: crear perfil temporal.
            Document perfil = new Document("id_empleado", codigo)
                    .append("foto_url", null)
                    .append("biografia", "Perfil temporal de prueba.")
                    .append("descripcion", "Empleado de demostracion.")
                    .append("fecha_actualizacion", new Date());

            creado = dao.registrarPerfil(perfil);

            System.out.println("CREATE | Registrado: " + creado);

            if (!creado) {
                return;
            }

            // READ: consultar el perfil.
            Document encontrado = dao.buscarPerfil(codigo);

            System.out.println("READ | Encontrado: "
                    + (encontrado != null));

            if (encontrado == null) {
                throw new IllegalStateException(
                        "No se pudo recuperar el perfil."
                );
            }

            System.out.println("Biografia inicial: "
                    + encontrado.getString("biografia"));

            // UPDATE: actualizar información.
            boolean actualizado = dao.actualizarPerfil(
                    codigo,
                    null,
                    "Biografia actualizada desde Java.",
                    "Descripcion actualizada mediante CRUD."
            );

            Document actualizadoDoc = dao.buscarPerfil(codigo);

            boolean updateVerificado = actualizado
                    && actualizadoDoc != null
                    && "Biografia actualizada desde Java."
                    .equals(actualizadoDoc.getString("biografia"));

            System.out.println("UPDATE | Correcto: " + updateVerificado);

            if (!updateVerificado) {
                throw new IllegalStateException(
                        "No se pudo verificar la actualización."
                );
            }

            System.out.println("Nueva biografia: "
                    + actualizadoDoc.getString("biografia"));

        } catch (Exception e) {

            System.err.println("ERROR: " + e.getMessage());
            e.printStackTrace();

        } finally {

            // DELETE: eliminar exclusivamente el documento temporal.
            try {
                DatosEmpleadoDAO dao =
                        new DatosEmpleadoDAO(conexion.getBaseDatos());

                if (creado) {
                    boolean eliminado = dao.eliminarPerfil(codigo);

                    System.out.println("DELETE | Eliminado: " + eliminado);

                    boolean ausente = dao.buscarPerfil(codigo) == null;

                    System.out.println("VERIFICACION | Ausente: " + ausente);
                }

                // Comprobar que E001 sigue existiendo.
                System.out.println("E001 sigue registrado: "
                        + (dao.buscarPerfil("E001") != null));

            } catch (Exception e) {
                System.err.println("Error durante la limpieza: "
                        + e.getMessage());
            } finally {
                conexion.cerrarConexion();
            }
        }
    }
}
