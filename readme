🏨 Hotel Cachivache - API de Gestión de Eventos y Reservas

Backend desarrollado en Node.js y Express bajo una arquitectura en capas, diseñado para gestionar los eventos, actividades y reservas de habitaciones de un hotel. Esta primera etapa establece la estructura base escalable de la API REST utilizando módulos ES (ESM).

🛠️ Tecnologías utilizadas

• Node.js (Entorno de ejecución con soporte para ES Modules)
• Express (Framework web para la creación de la API REST)
• Mongoose (Modelado de datos para MongoDB)
• Dotenv (Gestión de variables de entorno)

📁 Estructura del proyecto

hotel-cachivache/
├── src/
│   ├── config/          # Configuraciones generales y conexión a base de datos
│   ├── controllers/     # Controladores para manejar las peticiones HTTP
│   ├── daos/            # Data Access Objects (interacción directa con la BD)
│   ├── middlewares/     # Middlewares personalizados (validaciones, errores, etc.)
│   ├── models/          # Esquemas y modelos de Mongoose
│   │   ├── event.model.js     # Modelo base para eventos del hotel
│   │   └── user.model.js      # Modelo base para usuarios/huéspedes
│   ├── repositories/    # Capa de abstracción entre servicios y DAOs
│   ├── routes/          # Definición de endpoints de la API
│   │   ├── events.router.js
│   │   └── sessions.router.js
│   ├── services/        # Lógica de negocio
│   ├── utils/           # Funciones auxiliares y utilidades
│   ├── app.js           # Configuración de Express y middlewares globales
│   └── server.js        # Punto de entrada que levanta el servidor
├── .env.example         # Plantilla de variables de entorno requeridas
├── .gitignore           # Archivos y carpetas ignorados por Git
├── package.json         # Dependencias y scripts del proyecto
└── README.md            # Documentación del proyectoa

⚙️ Instalación

1. Clonar el repositorio:bash
git clone <URL_DE_TU_REPOSITORIO>
Usa el código con precaución.
2. Ingresar a la carpeta del proyecto:bash
cd hotel-cachivache
Usa el código con precaución.
3. Instalar las dependencias:bash
npm install
Usa el código con precaución.

🔐 Configuración de variables de entorno

1. Crear un archivo .env en la raíz del proyecto tomando como referencia el archivo .env.example.
2. Completar las variables necesarias:
env
PORT=3000
NODE_ENV=development
MONGO_URL=mongodb://localhost:27017/hotel_cachivache
JWT_SECRET=tu_clave_secreta_aqui
Usa el código con precaución.

▶️ Cómo ejecutar el proyecto

Para iniciar el servidor en modo desarrollo:
bash
npm run dev
Usa el código con precaución.
Para iniciar el servidor en modo producción:
bash
npm start
Usa el código con precaución.
Una vez iniciado, el servidor estará escuchando en http://localhost:3000 (o en el puerto configurado en tu archivo .env).

📌 Rutas disponibles


Estado del servidor

• GET /api/health
Verifica que el servidor esté funcionando correctamente.
Respuesta esperada (200 OK):
json
{
  "status": "ok",
  "message": "Servidor activo"
}
Usa el código con precaución.

Eventos del Hotel

• GET /api/events
Obtiene el listado de eventos disponibles en el hotel (en esta etapa inicial devuelve una lista vacía).
Respuesta esperada (200 OK):
json
{
  "status": "success",
  "payload": []
}
Usa el código con precaución.

Sesiones

• GET /api/sessions
Endpoint base de verificación del módulo de sesiones (estructura inicial preparada para futuras entregas de autenticación con registro, login y JWT).
