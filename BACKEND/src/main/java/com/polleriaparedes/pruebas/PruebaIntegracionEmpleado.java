
package com.polleriaparedes.pruebas;

import com.polleriaparedes.config.ConexionPostgreSQL;
import com.polleriaparedes.config.ConexionMongoDB;

import com.mongodb.client.MongoCollection;
import com.mongodb.client.MongoDatabase;
import org.bson.Document;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

public class PruebaIntegracionEmpleado {

    public static void main(String[] args) {

        String idEmpleado = "E001";

        System.out.println("======================================");
        System.out.println("   PRUEBA DE INTEGRACION - POLLERIA");
        System.out.println("======================================");

        String nombre = "";
        String apellido = "";
        String cargo = "";
        String telefono = "";

        String foto = "";
        String biografia = "";
        String descripcion = "";

        // 1. CONSULTAR POSTGRESQL PRINCIPAL
        System.out.println("\n[1] CONSULTANDO POSTGRESQL...");

        String sql = """
            SELECT nombre_empleado, apellido_empleado,
                   cargo, telefono_empleado
            FROM empleado
            WHERE id_empleado = ?
        """;

        try (Connection conexion = ConexionPostgreSQL.conectar();
             PreparedStatement ps = conexion.prepareStatement(sql)) {

            ps.setString(1, idEmpleado);

            try (ResultSet rs = ps.executeQuery()) {

                if (rs.next()) {
                    nombre = rs.getString("nombre_empleado");
                    apellido = rs.getString("apellido_empleado");
                    cargo = rs.getString("cargo");
                    telefono = rs.getString("telefono_empleado");

                    System.out.println("Conexion PostgreSQL: OK");
                    System.out.println("Empleado encontrado: " + idEmpleado);
                } else {
                    System.out.println("Empleado no encontrado.");
                    return;
                }
            }

        } catch (Exception e) {
            System.out.println("Error PostgreSQL: " + e.getMessage());
            return;
        }

        // 2. CONSULTAR MONGODB
        System.out.println("\n[2] CONSULTANDO MONGODB...");

        ConexionMongoDB mongo = null;

        try {
            mongo = new ConexionMongoDB();

            MongoDatabase db = mongo.getBaseDatos();

            MongoCollection<Document> coleccion =
                    db.getCollection("Datos_Empleado");

            Document perfil = coleccion.find(
                    new Document("id_empleado", idEmpleado)
            ).first();

            if (perfil != null) {
                foto = perfil.getString("foto_url");
                biografia = perfil.getString("biografia");
                descripcion = perfil.getString("descripcion");

                System.out.println("Conexion MongoDB: OK");
                System.out.println("Perfil encontrado: " + idEmpleado);
            } else {
                System.out.println("Perfil complementario no encontrado.");
            }

        } catch (Exception e) {
            System.out.println("Error MongoDB: " + e.getMessage());
            return;

        } finally {
            if (mongo != null) {
                mongo.cerrarConexion();
            }
        }

        // 3. MOSTRAR INFORMACION INTEGRADA
        System.out.println("\n======================================");
        System.out.println("       PERFIL INTEGRADO DEL EMPLEADO");
        System.out.println("======================================");

        System.out.println("ID:          " + idEmpleado);
        System.out.println("Nombre:      " + nombre);
        System.out.println("Apellido:    " + apellido);
        System.out.println("Cargo:       " + cargo);
        System.out.println("Telefono:    " + telefono);

        System.out.println("--------------------------------------");

        System.out.println("Foto:        " + foto);
        System.out.println("Biografia:   " + biografia);
        System.out.println("Descripcion: " + descripcion);

        System.out.println("======================================");
        System.out.println("RESULTADO: PRUEBA FINALIZADA");
        System.out.println("======================================");
    }
}
