
package com.polleriaparedes.config;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class ConexionPostgreSQLSeguridad {

    private static final String BD =
            "PolleriaParedes_Seguridad";

    private static final String USUARIO =
            "postgres";

    private static final String VARIABLE_PASSWORD =
            "POLLERIA_DB_PASSWORD";

    public static Connection conectar() throws SQLException {

        String url = "jdbc:postgresql://localhost:5432/" + BD;

        String password = System.getenv(VARIABLE_PASSWORD);

        if (password == null || password.isBlank()) {
            throw new SQLException(
                    "Falta configurar POLLERIA_DB_PASSWORD."
            );
        }

        return DriverManager.getConnection(
                url,
                USUARIO,
                password
        );
    }
}
