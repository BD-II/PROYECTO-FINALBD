
package com.polleriaparedes.pruebas;

import com.polleriaparedes.config.ConexionMongoDB;
import com.polleriaparedes.dao.mongo.PlatoDAO;
import org.bson.Document;
import com.mongodb.client.FindIterable;

public class PruebaLecturaCatalogoMongoDB {

    public static void main(String[] args) {

        ConexionMongoDB conexion = new ConexionMongoDB();

        try {
            var bd = conexion.getBaseDatos();

            System.out.println("BASE DE DATOS: " + bd.getName());

            PlatoDAO dao = new PlatoDAO(bd);

            FindIterable<Document> platos = dao.listarPlatos();

            int contador = 0;

            for (Document plato : platos) {

                System.out.println("-----------------------------");
                System.out.println("ID: " + plato.getString("id_plato"));
                System.out.println("Nombre: " + plato.getString("nombre"));
                System.out.println("Categoría: " + plato.getString("categoria"));

                contador++;
            }

            System.out.println("=============================");
            System.out.println("TOTAL DE PLATOS: " + contador);

        } catch (Exception e) {

            System.err.println("ERROR: " + e.getMessage());
            e.printStackTrace();

        } finally {
            conexion.cerrarConexion();
        }
    }
}
