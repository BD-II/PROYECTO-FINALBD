
package com.polleriaparedes.pruebas;

import com.polleriaparedes.config.ConexionPostgreSQLSeguridad;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.Statement;

public class PruebaConexionSeguridad {

    public static void main(String[] args) {

        try (
            Connection conexion = ConexionPostgreSQLSeguridad.conectar();
            Statement sentencia = conexion.createStatement();
            ResultSet resultado = sentencia.executeQuery(
                "SELECT current_database(), current_user"
            )
        ) {

            if (resultado.next()) {
                System.out.println("CONEXION EXITOSA");
                System.out.println("Base de datos: "
                        + resultado.getString(1));
                System.out.println("Usuario: "
                        + resultado.getString(2));
            }

        } catch (Exception e) {
            System.err.println("ERROR DE CONEXION:");
            e.printStackTrace();
        }
    }
}
