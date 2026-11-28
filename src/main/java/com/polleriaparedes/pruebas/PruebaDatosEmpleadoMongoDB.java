
package com.polleriaparedes.pruebas;

import com.polleriaparedes.config.ConexionMongoDB;
import com.polleriaparedes.dao.mongo.DatosEmpleadoDAO;
import org.bson.Document;

public class PruebaDatosEmpleadoMongoDB {

    public static void main(String[] args) {

        ConexionMongoDB conexion = new ConexionMongoDB();

        try {
            var bd = conexion.getBaseDatos();

            System.out.println("BASE DE DATOS: " + bd.getName());

            DatosEmpleadoDAO dao = new DatosEmpleadoDAO(bd);

            Document perfil = dao.buscarPerfil("E001");

            if (perfil != null) {
                System.out.println("PERFIL ENCONTRADO:");
                System.out.println(perfil.toJson());
            } else {
                System.out.println("No se encontro el perfil E001.");
            }

        } catch (Exception e) {
            System.err.println("ERROR: " + e.getMessage());
            e.printStackTrace();

        } finally {
            conexion.cerrarConexion();
        }
    }
}
