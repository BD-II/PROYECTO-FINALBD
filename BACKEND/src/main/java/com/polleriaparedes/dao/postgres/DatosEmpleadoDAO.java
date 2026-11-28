
package com.polleriaparedes.dao.mongo;

import com.mongodb.MongoWriteException;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.MongoDatabase;
import com.mongodb.client.FindIterable;
import com.mongodb.client.result.InsertOneResult;
import com.mongodb.client.result.UpdateResult;
import com.mongodb.client.result.DeleteResult;
import org.bson.Document;

import java.util.Date;

public class DatosEmpleadoDAO {

    private final MongoCollection<Document> coleccion;

    // Constructor
    public DatosEmpleadoDAO(MongoDatabase bd) {
        coleccion = bd.getCollection("Datos_Empleado");
    }

    // READ: listar todos los perfiles
    public FindIterable<Document> listarPerfiles() {
        return coleccion.find()
                .sort(new Document("id_empleado", 1));
    }

    // READ: buscar perfil por ID
    public Document buscarPerfil(String idEmpleado) {

        return coleccion.find(
                new Document("id_empleado", idEmpleado)
        ).first();
    }

    // CREATE: registrar perfil
    public boolean registrarPerfil(Document perfil) {

        String id = perfil.getString("id_empleado");

        if (id == null || id.isBlank()) {
            System.out.println("El ID del empleado es obligatorio.");
            return false;
        }

        if (buscarPerfil(id) != null) {
            System.out.println("El perfil del empleado ya existe.");
            return false;
        }

        try {
            InsertOneResult resultado = coleccion.insertOne(perfil);
            return resultado.wasAcknowledged();

        } catch (MongoWriteException e) {
            System.out.println("Error al registrar perfil: " + e.getMessage());
            return false;
        }
    }

    // UPDATE: actualizar información complementaria
    public boolean actualizarPerfil(
            String idEmpleado,
            String fotoUrl,
            String biografia,
            String descripcion) {

        Document filtro = new Document("id_empleado", idEmpleado);

        Document cambios = new Document("$set",
                new Document("foto_url", fotoUrl)
                        .append("biografia", biografia)
                        .append("descripcion", descripcion)
                        .append("fecha_actualizacion", new Date()));

        UpdateResult resultado = coleccion.updateOne(filtro, cambios);

        return resultado.getModifiedCount() > 0;
    }

    // DELETE: eliminar perfil
    public boolean eliminarPerfil(String idEmpleado) {

        if (idEmpleado == null || idEmpleado.isBlank()) {
            return false;
        }

        DeleteResult resultado = coleccion.deleteOne(
                new Document("id_empleado", idEmpleado)
        );

        return resultado.getDeletedCount() > 0;
    }
}
