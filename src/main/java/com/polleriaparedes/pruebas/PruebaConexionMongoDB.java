
package com.polleriaparedes.pruebas;

import com.polleriaparedes.config.ConexionMongoDB;
import com.mongodb.client.MongoDatabase;
import org.bson.Document;

public class PruebaConexionMongoDB {

    public static void main(String[] args) {

        ConexionMongoDB conexion = null;

        try {
            conexion = new ConexionMongoDB();

            MongoDatabase db = conexion.getBaseDatos();

            db.runCommand(new Document("ping", 1));

            System.out.println("CONEXION EXITOSA A MONGODB");
            System.out.println("Base de datos: " + db.getName());

        } catch (Exception e) {
            System.err.println("ERROR DE CONEXION MONGODB:");
            e.printStackTrace();

        } finally {
            if (conexion != null) {
                conexion.cerrarConexion();
            }
        }
    }
}
