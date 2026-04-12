# 🚀 Dashboard Inventario Fullstack

## 📋 Descripción del Proyecto

Aplicación fullstack para la gestión de inventario y usuarios en una tienda, desarrollada con Node.js, Express, TypeScript, MongoDB (Mongoose) en el backend y React + Material UI en el frontend. Incluye autenticación, roles, dashboard gerencial, métricas clave y administración de productos y usuarios.

---

## ✨ Funcionalidades Implementadas

### 🔐 Sistema de Autenticación y Roles
- Registro y login de usuarios con contraseñas encriptadas (bcrypt)
- Gestión de sesiones seguras mediante JWT
- Roles: ADMIN y USER, con permisos diferenciados
- Activación/inactivación de usuarios

### 🛠️ Sistema CRUD
- CRUD completo de productos y usuarios
- Búsqueda, filtrado y paginación en productos y usuarios
- Edición y eliminación lógica (soft delete) de productos y usuarios
- Validación robusta de datos

### 📊 Dashboard Gerencial
- KPIs: total de productos, valor total de inventario, categoría líder
- Gráficos de distribución de categorías y top productos más caros
- Tabla de actividad reciente (últimos productos creados)
- Tabla principal de inventario con paginación y filtros

### 🏗️ Arquitectura Técnica
- Backend modular: Express, TypeScript, Mongoose, middlewares, controladores y servicios
- Frontend moderno: React, Hooks, Material UI, React Router, Axios, Recharts, React Hook Form, Dayjs, decimal.js
- API RESTful con manejo de errores centralizado y respuestas JSON
- Seguridad y validación en backend y frontend

---

## ✅ Estado Actual y Checklist de Entrega

### Backend (Node.js + TypeScript + Express + MongoDB)
- ✅ CRUD de productos (paginación, búsqueda y filtros)
- ✅ CRUD de usuarios (con filtro por estado)
- ✅ CRUD de categorías (módulo disponible)
- ✅ Conexión y configuración de MongoDB
- ✅ Autenticación y autorización (registro/login, JWT, middleware, roles)
- ✅ Validaciones y manejo centralizado de errores
- ✅ Documentación (README, payloads de ejemplo y colección de Postman)

### Frontend (React + MUI)
- ✅ Dashboard gerencial con KPIs, gráficos y actividad reciente
- ✅ Listado de productos con paginación, filtros y acciones
- ✅ Gestión de productos (crear, editar, eliminar)
- ✅ Gestión de usuarios (solo ADMIN)
- ✅ Autenticación (login, protección de rutas, logout)
- ✅ Validaciones visuales y feedback de carga/errores
- ✅ Diseño responsive y branding visual (header, menú, login, favicon)

### Estado del Proyecto
- Backend: funcional para entorno de desarrollo
- Frontend: funcional para entorno de desarrollo
- Pendientes de mejora: pruebas automatizadas, reportes avanzados y CI/CD

---

## 🔧 Stack Técnico

| Tecnología      | Versión/Recomendado | Propósito                        |
|-----------------|--------------------|----------------------------------|
| Node.js         | 18+                | Backend runtime                  |
| TypeScript      | 5+                 | Tipado estático                  |
| Express         | 4+                 | Framework backend                |
| MongoDB         | 4+                 | Base de datos NoSQL              |
| Mongoose        | 7+                 | ODM para MongoDB                 |
| React           | 18+                | Frontend SPA                     |
| Material UI     | 5+                 | UI Framework                     |
| Axios           | Última             | Cliente HTTP                     |
| Recharts        | Última             | Gráficos y visualización         |
| React Hook Form | Última             | Formularios                      |
| Dayjs           | Última             | Manejo de fechas                 |
| decimal.js      | Última             | Precisión en cálculos monetarios |

---

## 📁 Estructura del Proyecto

dashboard-inventario-fullstack/
├── backend/
│   ├── config/           # Configuración y conexión a MongoDB
│   ├── controllers/      # Lógica de negocio (productos, usuarios, auth)
│   ├── middlewares/      # Middlewares (auth, roles, errores)
│   ├── models/           # Modelos Mongoose
│   ├── routes/           # Rutas Express
│   ├── services/         # Servicios auxiliares
│   ├── index.ts          # Entry point backend
│   └── .env.example      # Variables de entorno ejemplo
├── frontend/
│   ├── public/           # Archivos públicos
│   └── src/
│       ├── components/   # Componentes reutilizables
│       ├── views/        # Vistas principales (Dashboard, Inventario, Usuarios)
│       ├── api/          # Lógica de consumo de API
│       ├── hooks/        # Custom hooks
│       ├── utils/        # Utilidades
│       └── App.tsx       # Entry point frontend
├── .gitignore
└── README.md

---

## 🔐 Seguridad Implementada

- Contraseñas encriptadas con bcrypt
- Autenticación JWT
- Validación de datos en backend y frontend
- Roles y permisos (ADMIN, USER)
- Manejo de errores centralizado

---

## 🚀 Funcionalidades por Implementar

- Pruebas automatizadas (unitarias/integración)
- Mejoras en reportes y métricas
- Notificaciones en tiempo real
- Integración de despliegue continuo

---

## 📦 Ejemplos de Payloads para la API

### Registro de usuario (ADMIN o USER)
**POST** `/api/auth/register`
```json
{
  "name": "Admin Demo",
  "email": "admin@demo.com",
  "password": "admin123",
  "role": "ADMIN"
}
```

### Login
**POST** `/api/auth/login`
```json
{
  "email": "admin@demo.com",
  "password": "admin123"
}
```

### Crear producto
**POST** `/api/productos`
```json
{
  "title": "Producto de prueba",
  "description": "Descripción del producto",
  "price": 100,
  "category": "Electrónica",
  "images": ["https://via.placeholder.com/150"],
  "stock": 10
}
```

### Actualizar producto
**PUT** `/api/productos/:id`
```json
{
  "title": "Producto actualizado",
  "description": "Nueva descripción",
  "price": 120,
  "category": "Electrodomésticos",
  "images": ["https://via.placeholder.com/150"],
  "stock": 8
}
```

### Crear usuario (ADMIN)
**POST** `/api/usuarios`
```json
{
  "name": "Nuevo Usuario",
  "email": "user@demo.com",
  "password": "user123",
  "role": "USER"
}
```

---

## Pruebas con Postman

1. Abre Postman y ve a "Importar".
2. Selecciona el archivo ubicado en `postman/dashboard-inventario-api.postman_collection.json`.
3. Crea un entorno en Postman con la variable:
   - `base_url`: URL base de tu API (por ejemplo, `http://localhost:4000`)
4. Selecciona el entorno antes de ejecutar las requests.
5. Ejecuta primero `Auth > Login` y copia el `token` JWT de la respuesta.
6. Crea una variable de entorno `token` y pega el valor JWT.
7. En las requests protegidas, usa `Authorization: Bearer {{token}}`.
8. Ejecuta las peticiones de productos, usuarios y categorías para validar los flujos principales.



## 💻 Instalación y Configuración

### Prerequisitos
- Node.js 18+
- MongoDB local o en contenedor
- Git

### ⚡ Inicio Rápido 

1. Clona el repositorio:
  ```bash
  git clone https://github.com/eliancasallas07/dashboard-inventario-fullstack.git
  cd dashboard-inventario-fullstack
  ```

2. Instala dependencias:
  - Backend:
    ```bash
    cd backend
    npm install
    ```
  - Frontend:
    ```bash
    cd ../frontend
    npm install
    ```

3. Crea y configura el archivo de entorno del backend:
  - Copia `backend/.env.example` a `backend/.env`
  - Ejemplo básico:
    ```env
    PORT=4000
    MONGO_URI=mongodb://localhost:27017/inventario
    JWT_SECRET=super_secret_key
    ```

4. Levanta MongoDB (si usas Docker):
  ```bash
  docker run -d -p 27017:27017 --name mongo-inventario mongo
  ```

5. Ejecuta el backend:
  ```bash
  cd backend
  npm run dev
  ```

6. Ejecuta el frontend:
  ```bash
  cd ../frontend
  npm start
  ```

7. Abre la app y verifica:
  - Frontend: `http://localhost:3001`
  - Backend API: `http://localhost:4000`

### 🧭 Pasos de Instalación Detallados

1. Clona el repositorio:
  ```bash
  git clone https://github.com/eliancasallas07/dashboard-inventario-fullstack.git
  cd dashboard-inventario-fullstack
  ```

2. Configura variables de entorno:
  - Copia `.env.example` a `.env` dentro de `backend` y ajusta los valores.

3. Instala dependencias:
  - Backend:
    ```bash
    cd backend
    npm install
    ```
  - Frontend:
    ```bash
    cd ../frontend
    npm install
    ```

4. Levanta MongoDB (local con Docker):
  ```bash
  docker run -d -p 27017:27017 --name mongo-inventario mongo
  ```

5. Ejecuta el backend (API en `http://localhost:4000`):
  ```bash
  cd backend
  npm run dev
  ```

6. Ejecuta el frontend (app en `http://localhost:3001`):
  ```bash
  cd ../frontend
  npm start
  ```

7. URLs de desarrollo:
  - Frontend: `http://localhost:3001`
  - Backend API: `http://localhost:4000`

### 🔑 Credenciales Demo

- ADMIN
  - Email: `admin@demo.com`
  - Password: `admin123`
- USER
  - Email: `user@demo.com`
  - Password: `user123`

### 🛟 Solución de Problemas Comunes

- `Error de conexión a MongoDB`
  - Verifica que Mongo esté activo en `mongodb://localhost:27017`
  - Si usas Docker, revisa: `docker ps`
- `El frontend no abre`
  - Verifica que esté libre el puerto `3001`
  - Vuelve a correr `npm start` dentro de `frontend`
- `El backend no responde`
  - Verifica que esté corriendo en `http://localhost:4000`
  - Revisa variables de entorno en `backend/.env`
- `Sesiones ADMIN/USER se mezclan`
  - El proyecto usa `sessionStorage`, cada pestaña mantiene su propia sesión
  - Para pruebas limpias, cierra sesión y vuelve a entrar en cada pestaña



---

## 🧪 Testing

- Pruebas manuales con Postman (colección incluida en /postman)
- Validación de flujos de autenticación, CRUD y dashboard

---

## 📝 Notas de Desarrollo

Proyecto realizado siguiendo buenas prácticas de arquitectura, seguridad y experiencia de usuario, ideal para portafolio profesional y pruebas técnicas.

Desarrollado con ❤️ usando Node.js, TypeScript, MongoDB y React.

---
