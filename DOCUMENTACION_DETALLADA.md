# 📚 Documentación - Dashboard Inventario

## BACKEND

### backend/index.ts
Archivo principal. Inicia el servidor Express, conecta a MongoDB, configura CORS y define todas las rutas.

### backend/config/db.ts
Conecta la aplicación a MongoDB usando Mongoose.

### backend/models/
- **product.model.ts**: Estructura de Producto (título, precio, categoría, stock)
- **user.model.ts**: Estructura de Usuario (nombre, email, password encriptado, rol)
- **category.model.ts**: Estructura de Categoría (nombre, imagen)

### backend/controllers/
- **auth.controller.ts**: Registro (encripta password) y Login (genera JWT token)
- **product.controller.ts**: CRUD de productos (crear, leer, editar, eliminar)
- **user.controller.ts**: CRUD de usuarios (solo ADMIN)
- **category.controller.ts**: CRUD de categorías

### backend/routes/
Define los endpoints HTTP:
- `/api/auth/register` → Crear cuenta
- `/api/auth/login` → Iniciar sesión
- `/api/productos` → CRUD productos (ADMIN crea/edita/elimina, USER solo lee)
- `/api/usuarios` → CRUD usuarios (solo ADMIN)
- `/api/category` → CRUD categorías

### backend/middlewares/
- **auth.middleware.ts**: Valida JWT token y verifica rol (ADMIN vs USER)
- **errorHandler.middleware.ts**: Maneja errores y devuelve respuestas JSON limpias

---

## FRONTEND

### frontend/src/index.tsx & App.tsx
Punto entrada de React. Carga el componente AppRouter.

### frontend/src/AppRouter.tsx
Define qué página mostrar según la URL:
- `/login` → LoginView (sin protección)
- `/dashboard` → DashboardView (protegido)
- `/productos` → ProductosView (protegido)
- `/usuarios` → UsuariosView (solo ADMIN)

### frontend/src/components/
- **Layout.tsx**: Barra azul arriba + menú lateral (desktop) o drawer (móvil)
- **ProtectedRoute.tsx**: Guard que valida token antes de acceder a ruta

### frontend/src/views/
- **LoginView.tsx**: Formulario login con email/password
- **DashboardView.tsx**: KPIs y gráficos (PieChart + BarChart de productos)
- **ProductosView.tsx**: Tabla de productos con CRUD
- **UsuariosView.tsx**: Tabla de usuarios con CRUD (solo ADMIN)

### frontend/src/api/
- **authApi.ts**: Funciones login() y register()
- **productApi.ts**: Funciones para CRUD productos
- **userApi.ts**: Funciones para CRUD usuarios

---

## CONFIGURACIÓN

### .gitignore
Excluye de Git: node_modules/, .env (variables sensibles)

### README.md
Instrucciones instalación, credenciales demo, ejemplos Postman

### postman/ 
Colección para probar endpoints en Postman

---

## FLUJO BÁSICO

**Login:**
Usuario ingresa email/password → LoginView envía POST /api/auth/login → Backend valida y devuelve JWT → JWT guarda en sessionStorage → Redirige a /dashboard

**Crear Producto (ADMIN):**
Click "Nuevo" → Abre modal → Llena datos → Envía POST /api/productos + JWT → Backend valida ADMIN → Guarda en BD → Tabla se actualiza

**Ver Productos (USER o ADMIN):**
GET /api/productos + JWT → Backend devuelve lista → Renderiza tabla

---

## PUNTOS CLAVE

✅ **Seguridad:** JWT token + bcrypt (password encriptado) + validación roles
✅ **Arquitectura:** Modular (controllers, routes, models separados)
✅ **BD:** MongoDB con Mongoose (esquemas validados)
✅ **Frontend:** React + Material UI (responsive design)
✅ **API:** RESTful (GET/POST/PUT/DELETE bien definidos)
✅ **sessionStorage:** Cada pestaña = sesión independiente

---

## CREDENCIALES DEMO

```
ADMIN:
  Email: admin@demo.com
  Password: admin123
  
USER:
  Email: user@demo.com
  Password: user123
```

---

## ARRANQUE RÁPIDO

1) Backend
- Ir a la carpeta `backend`
- Ejecutar `npm install`
- Ejecutar `npm run dev`

2) Frontend
- Ir a la carpeta `frontend`
- Ejecutar `npm install`
- Ejecutar `npm start`

3) Acceso
- Frontend: `http://localhost:3001`
- Backend: `http://localhost:4000`

---

## VARIABLES .ENV MÍNIMAS

Backend (`backend/.env`):
- `PORT=4000`
- `MONGODB_URI=mongodb://localhost:27017/dashboard_inventario`

Frontend (`frontend/.env`):
- `REACT_APP_API_URL=http://localhost:4000`

---

## ERRORES COMUNES

- `401 Unauthorized`
  - El token expiró o no existe. Cerrar sesión e iniciar de nuevo.

- `403 Forbidden`
  - El usuario no tiene rol ADMIN para esa acción.

- No conecta a MongoDB
  - Revisar que MongoDB esté activo y que `MONGODB_URI` sea correcta.

- CORS bloqueado
  - Verificar puertos correctos: frontend 3001 y backend 4000.


