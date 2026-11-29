package com.polleriaparedes.pruebas;

import com.polleriaparedes.config.ConexionPostgreSQLSeguridad;
import de.mkammerer.argon2.Argon2Factory;
import java.util.Arrays;
import javax.swing.JOptionPane;
import javax.swing.JPasswordField;

public class CrearCuentaPrueba {

    public static void main(String[] args) throws Exception {
        // Sustituye estos valores por el empleado y el rol que viste en pgAdmin.
        String idEmpleado = "E001";
        int idRol = 1;
        String usuario = "prueba_" + idEmpleado;

        JPasswordField campo = new JPasswordField(20);
        int opcion = JOptionPane.showConfirmDialog(
                null, campo, "Contraseña para la cuenta de prueba",
                JOptionPane.OK_CANCEL_OPTION, JOptionPane.PLAIN_MESSAGE);

        if (opcion != JOptionPane.OK_OPTION) {
            return;
        }

        char[] clave = campo.getPassword();
        campo.setText("");

        try {
            if (clave.length == 0) {
                throw new IllegalArgumentException("Escribe una contraseña de prueba.");
            }

            var argon2 = Argon2Factory.create(Argon2Factory.Argon2Types.ARGON2id);
            String hash = argon2.hash(3, 65536, 1, clave);

            String sql = """
                    INSERT INTO public.cuenta
                        (id_empleado, id_rol, usuario, password_hash, estado)
                    VALUES (?, ?, ?, ?, TRUE)
                    """;

            try (var conexion = ConexionPostgreSQLSeguridad.conectar(); var consulta = conexion.prepareStatement(sql)) {
                consulta.setString(1, idEmpleado);
                consulta.setInt(2, idRol);
                consulta.setString(3, usuario);
                consulta.setString(4, hash);
                consulta.executeUpdate();
            }

            System.out.println("Cuenta de prueba creada para " + idEmpleado);
        } finally {
            Arrays.fill(clave, '\0');
        }
    }
}
