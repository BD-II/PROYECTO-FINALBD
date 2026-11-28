# 🍗 Pollería Paredes

<p align="center">
  **Evolución y modernización de la arquitectura del sistema**
  <br>
  Proyecto de Ingeniería de Software – UTP
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-26-orange?logo=openjdk&logoColor=white" />
  <img src="https://img.shields.io/badge/PostgreSQL-18-4169E1?logo=postgresql&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-8.0.38-47A248?logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/NetBeans-31-1B6AC6?logo=apachenetbeanside&logoColor=white" />
  <img src="https://img.shields.io/badge/Maven-Build-C71A36?logo=apachemaven&logoColor=white" />
</p>

---

## 📌 Acerca del proyecto

Pollería Paredes es un sistema de gestión desarrollado como proyecto académico de Ingeniería de Software.

Este repositorio documenta la evolución de la arquitectura original mediante la incorporación de nuevas tecnologías, la separación de responsabilidades y la integración de bases de datos relacionales y NoSQL.

El objetivo de los cambios fue mejorar la organización del almacenamiento de información y preparar el backend para su futura integración con un frontend web.

## 🔄 Cambios realizados respecto al proyecto original

### 1. Separación de las bases de datos PostgreSQL

Se reorganizó la administración de la información mediante dos bases de datos independientes:

| Base de datos | Función |
|---|---|
| `PolleriaParedesBD` | Conserva la información principal del negocio. |
| `PolleriaParedes_Seguridad` | Gestiona la información relacionada con identidad, cuentas y roles. |

La separación permite diferenciar los datos operativos del negocio de la información relacionada con el acceso al sistema.

### 2. Incorporación de MongoDB

Se incorporó MongoDB como almacenamiento NoSQL, creando la base de datos `PolleriaParedes_Catalogo`.

Se trabaja con dos colecciones:

- **Catalogo_Platos:** almacena información complementaria de los platos, incluyendo imágenes, etiquetas, presentaciones y otros atributos.
- **Datos_Empleado:** almacena información complementaria de los empleados, como fotografías, biografías y descripciones personales.

La colección `Catalogo_Platos` conserva sus documentos existentes y se incorporó `Datos_Empleado` para ampliar la información de los perfiles personales.

### 3. Modificaciones en el backend Java

Se adaptó el backend para trabajar con las nuevas conexiones y la distribución de información.

Principales modificaciones:

- Incorporación de una conexión independiente para PostgreSQL principal.
- Incorporación de una conexión independiente para PostgreSQL seguridad.
- Integración de la conexión con MongoDB.
- Implementación de DAO para acceder a las colecciones de MongoDB.
- Incorporación de operaciones CRUD para los datos complementarios de empleados.
- Adaptación de los servicios para consultar información de diferentes fuentes.
- Incorporación de un endpoint para consultar perfiles de empleados.

### 4. Integración de información entre bases de datos

Se implementó una prueba de integración utilizando el empleado `E001`.

El backend Java realiza las siguientes operaciones:

1. Consulta PostgreSQL principal para obtener nombre, apellido, cargo y teléfono.
2. Consulta MongoDB para obtener fotografía, biografía y descripción.
3. Combina la información obtenida.
4. Presenta el perfil integrado en la consola.

Esta prueba permitió comprobar que ambas tecnologías pueden trabajar conjuntamente mediante Java.

## 🏗️ Nueva arquitectura

La arquitectura propuesta organiza el sistema en tres capas:

**Frontend Web**
- HTML
- CSS
- JavaScript

**Backend Java**
- Servidor HTTP / API REST.
- Servicios de autenticación y autorización.
- Servicios de empleados y pedidos.
- DAO PostgreSQL.
- DAO MongoDB.

**Almacenamiento**
- PostgreSQL principal.
- PostgreSQL seguridad.
- MongoDB.

El backend actúa como intermediario entre las bases de datos y el frontend, evitando que la interfaz tenga que conectarse directamente a los sistemas de almacenamiento.

## 🗄️ Distribución de las bases de datos

| Base de datos | Tecnología | Contenido |
|---|---|---|
| PolleriaParedesBD | PostgreSQL | Clientes, empleados, proveedores, ingredientes, platos, recetas, pedidos, facturas, reservas e inventario. |
| PolleriaParedes_Seguridad | PostgreSQL | Empleados, cuentas y roles. |
| PolleriaParedes_Catalogo | MongoDB | Catálogo complementario de platos y perfiles de empleados. |

## 🧪 Pruebas realizadas

Se realizaron pruebas para comprobar las nuevas conexiones y funcionalidades:

- Conexión a PostgreSQL principal.
- Conexión a PostgreSQL seguridad.
- Conexión a MongoDB.
- Operaciones CRUD sobre `Catalogo_Platos`.
- Operaciones CRUD sobre `Datos_Empleado`.
- Consulta del perfil E001.
- Integración de datos de PostgreSQL y MongoDB mediante Java.
- Compilación del proyecto con Maven.

**Resultado de la prueba de integración:** ejecución satisfactoria y compilación `BUILD SUCCESS`.

## 💾 Respaldos de las bases de datos

Se prepararon respaldos para facilitar la recuperación del proyecto:

**PostgreSQL**
- `PolleriaParedesBD.backup`
- `PolleriaParedes_Seguridad.backup`

**MongoDB**
- `Catalogo_Platos.json`
- `Datos_Empleado.json`

Estos archivos permiten conservar los datos y reconstruir las bases de datos en otro entorno.

## 🛠️ Tecnologías y herramientas

| Tecnología | Versión |
|---|---|
| Java JDK | 26.0.2.1 |
| PostgreSQL | 18 |
| MongoDB Server | 8.0.38 |
| Apache NetBeans | 31 |
| Maven | Según configuración del proyecto |

## 📍 Estado del proyecto

- [x] Separación de bases de datos PostgreSQL.
- [x] Incorporación de MongoDB.
- [x] Creación de colección `Datos_Empleado`.
- [x] Conexiones independientes desde Java.
- [x] Operaciones CRUD de MongoDB.
- [x] Prueba de integración PostgreSQL + MongoDB.
- [x] Respaldos de las bases de datos.
- [ ] Desarrollo e integración del frontend web.
- [ ] Pruebas integrales del sistema completo.

---

<p align="center">
  **Pollería Paredes**
  <br>
  Proyecto académico – Ingeniería de Software
</p>
