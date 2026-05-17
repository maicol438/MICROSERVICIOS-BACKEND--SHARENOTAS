# 🧩 Microservicios Backend — Node.js + Express + MySQL + JWT

Arquitectura de microservicios con dos servicios independientes: autenticación y negocio.

## 📁 Estructura del Proyecto

```
microservicios-backend/
├── .gitignore
├── README.md
├── database.sql                  ← Script para crear la BD en phpMyAdmin
│
├── auth-service/                 ← Puerto 3000
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/authController.js
│   │   ├── models/userModel.js
│   │   ├── routes/authRoutes.js
│   │   └── index.js
│   ├── .env
│   └── package.json
│
└── business-service/             ← Puerto 3001
    ├── src/
    │   ├── config/db.js
    │   ├── controllers/businessController.js
    │   ├── middlewares/authMiddleware.js
    │   ├── routes/businessRoutes.js
    │   └── index.js
    ├── .env
    └── package.json
```

## ⚙️ Configuración Inicial

### 1. Base de datos
Abre phpMyAdmin y ejecuta el contenido de `database.sql` en la pestaña SQL.

### 2. Variables de entorno
Edita los archivos `.env` de cada servicio con tus credenciales reales de MySQL.

### 3. Instalar dependencias y levantar servicios

**auth-service** (Terminal 1):
```bash
cd auth-service
npm install
npm run dev
# 🔐 Servicio de Autenticación corriendo en http://localhost:3000
```

**business-service** (Terminal 2):
```bash
cd business-service
npm install
npm run dev
# 🚀 Servicio de Negocio corriendo en http://localhost:3001
```

---

## 🔌 Endpoints

### Auth Service — `http://localhost:3000`

| Método | Ruta                    | Descripción           | Auth |
|--------|-------------------------|-----------------------|------|
| POST   | `/api/auth/register`    | Registrar usuario     | ❌   |
| POST   | `/api/auth/login`       | Login → retorna JWT   | ❌   |

### Business Service — `http://localhost:3001`

| Método | Ruta                    | Descripción                    | Auth |
|--------|-------------------------|--------------------------------|------|
| GET    | `/api/business/data`    | Obtener items del usuario      | ✅   |
| POST   | `/api/business/data`    | Crear item de negocio          | ✅   |

---

## 🧪 Pruebas en Postman

### 1. Registrar usuario
```
POST http://localhost:3000/api/auth/register
Body (JSON):
{
  "username": "mcastillo",
  "email": "maicol@example.com",
  "password": "PasswordSeguro123"
}
```

### 2. Login (guarda el token)
```
POST http://localhost:3000/api/auth/login
Body (JSON):
{
  "email": "maicol@example.com",
  "password": "PasswordSeguro123"
}
→ Copia el "token" de la respuesta
```

### 3. Crear item (ruta protegida)
```
POST http://localhost:3001/api/business/data
Header: Authorization: Bearer <TU_TOKEN>
Body (JSON):
{
  "title": "Proyecto RentUp",
  "description": "Configuración inicial de microservicios"
}
```

### 4. Obtener items (ruta protegida)
```
GET http://localhost:3001/api/business/data
Header: Authorization: Bearer <TU_TOKEN>
```

---

## 🛠 Tecnologías

| Tecnología   | Uso                              |
|--------------|----------------------------------|
| Express      | Framework HTTP                   |
| mysql2       | Conexión a MySQL (pool)          |
| jsonwebtoken | Generación y verificación de JWT |
| bcryptjs     | Hash seguro de contraseñas       |
| dotenv       | Variables de entorno             |
| nodemon      | Auto-reload en desarrollo        |

---

## 👨‍💻 Autores

- [Nombre Integrante 1]
- [Nombre Integrante 2]
