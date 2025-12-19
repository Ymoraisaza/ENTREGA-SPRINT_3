# EduConnect - Red Social Académica (Backend)

[cite_start]EduConnect es una plataforma diseñada para fortalecer la colaboración académica entre estudiantes, docentes e investigadores[cite: 8]. [cite_start]Este sistema permite compartir recursos, publicar artículos, comentar investigaciones y organizar eventos en una comunidad educativa segura[cite: 10, 11].

## 🚀 Requerimientos Funcionales Implementados

### Gestión de Usuarios
* [cite_start]**Autenticación:** Registro y Login mediante JWT (JSON Web Tokens)[cite: 57].
* [cite_start]**Roles:** Sistema de permisos diferenciado para **estudiante, docente e investigador**[cite: 14, 59].
* [cite_start]**Seguridad:** Encriptación de contraseñas con Bcrypt[cite: 95].

### Interacción Social
* [cite_start]**Publicaciones:** Creación de contenido con texto, imágenes y enlaces[cite: 16, 61].
* [cite_start]**Social:** Sistema de comentarios y reacciones (likes) en tiempo real[cite: 16, 63].
* [cite_start]**Networking:** Funcionalidad para seguir a otros usuarios y ver seguidores[cite: 18].
* [cite_start]**Búsqueda:** Filtros de publicaciones por categoría (investigación, recursos, eventos, etc.)[cite: 17].

### Funcionalidades Académicas
* [cite_start]**Grupos:** Los docentes e investigadores pueden crear y gestionar grupos de estudio públicos o privados[cite: 19, 65].
* [cite_start]**Eventos:** Organización de eventos académicos virtuales con sistema de inscripción[cite: 21, 67].

### Moderación (Administrador)
* [cite_start]**Gestión de contenido:** Capacidad para eliminar publicaciones reportadas o inapropiadas[cite: 24, 48].

## 🛠️ Tecnologías Utilizadas
* [cite_start]**Node.js** & **Express**[cite: 73, 79].
* [cite_start]**MongoDB** & **Mongoose**[cite: 80, 81].
* [cite_start]**JWT** para autorización[cite: 84].
* [cite_start]**Bcrypt** para seguridad de datos[cite: 95].

## ⚙️ Instalación y Configuración

1. Clonar el repositorio:
2. Instalar dependencias:

Bash

npm install
3. Configurar variables de entorno (.env): Crea un archivo .env en la raíz con lo siguiente:

Fragmento de código

PORT=3000
MONGO_URI=tu_cadena_de_conexion_mongodb
JWT_SECRET=tu_clave_secreta

4. Iniciar el servidor:

Bash

npm run dev

🧪 Pruebas
Puedes probar las rutas utilizando Postman. Asegúrate de incluir el Bearer Token en las rutas protegidas después de iniciar sesión.