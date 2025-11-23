# Análisis de Problemas del Proyecto Red Social

## 🔴 Problemas Críticos de Seguridad

### 1. **Credenciales Expuestas**
- **Ubicación**: Variables de entorno proporcionadas por el usuario
- **Problema**: Credenciales sensibles expuestas públicamente
  - `DATABASE_URL` con credenciales de PostgreSQL
  - `CLIENT_SECRET` de Google OAuth
  - `EMAIL_PASSWORD` de Gmail
  - `JWT_SECRET` y `SESSION_SECRET`
- **Riesgo**: Acceso no autorizado a base de datos, cuentas de email y tokens JWT
- **Solución**: Regenerar todas las credenciales y usar archivos `.env` locales (nunca commitear)

### 2. **Falta de Archivo .env**
- **Problema**: No existe archivo `.env` en el proyecto
- **Impacto**: Las variables de entorno no están configuradas correctamente
- **Solución**: Crear archivos `.env` para backend y frontend

### 3. **URLs Hardcodeadas**
- **Ubicación**: Múltiples archivos
- **Problema**: URLs de desarrollo (`localhost:3000`, `localhost:5173`) hardcodeadas
- **Archivos afectados**:
  - `src/backend/config/passport.js` (línea 12)
  - `src/backend/controllers/authControllers.js` (líneas 61, 64)
  - `src/backend/routes/authRoutes.js` (línea 88)
  - `src/frontend/src/pages/Login.jsx` (línea 21)
- **Solución**: Usar variables de entorno

## 🟠 Problemas de Código

### 4. **Error en postServices.js**
- **Ubicación**: `src/backend/services/postServices.js` línea 24
- **Problema**: `Prisma.post.create` es incorrecto, debe ser `prisma.post.create`
- **Impacto**: Fallo al crear publicaciones
- **Solución**: Cambiar `Prisma` por `prisma` (instancia, no clase)

### 5. **Inconsistencia en postControllers.js**
- **Ubicación**: `src/backend/controllers/postControllers.js`
- **Problema**: 
  - Exporta una función que retorna un objeto (línea 10)
  - Algunos métodos llaman a `postServices()` como función (líneas 59, 78, 97, 101)
  - Otros llaman a `postServices.getAllPosts()` correctamente (línea 48)
- **Impacto**: Errores en runtime al llamar métodos
- **Solución**: Consistencia en el uso de servicios

### 6. **Código de Debug Residual**
- **Ubicación**: `src/backend/controllers/postControllers.js` líneas 5-8, 14-15, 20-25
- **Problema**: Múltiples `console.log` de debugging
- **Impacto**: Contaminación de logs en producción
- **Solución**: Eliminar o usar un logger apropiado

### 7. **Ruta Duplicada en index.js**
- **Ubicación**: `src/backend/index.js` líneas 36-40 y 43-45
- **Problema**: Ruta GET "/" definida dos veces
- **Impacto**: Confusión y comportamiento impredecible
- **Solución**: Eliminar duplicado

### 8. **Error Tipográfico en authControllers.js**
- **Ubicación**: `src/backend/controllers/authControllers.js` línea 12
- **Problema**: `succes` en lugar de `success`
- **Impacto**: Inconsistencia en respuestas API
- **Solución**: Corregir a `success`

### 9. **Dependencias Incorrectas en Frontend**
- **Ubicación**: `src/frontend/package.json`
- **Problema**: 
  - `multer` (línea 15) es una dependencia de backend, no frontend
  - `passport-google-oauth20` (línea 16) es una dependencia de backend
- **Impacto**: Bundle innecesariamente grande
- **Solución**: Eliminar dependencias de backend del frontend

### 10. **Importación Incorrecta en App.jsx**
- **Ubicación**: `src/frontend/src/App.jsx` línea 12
- **Problema**: `import Chats from "./pages/chats"` (minúscula) pero el archivo es `Chats.jsx`
- **Impacto**: Puede fallar en sistemas case-sensitive (Linux)
- **Solución**: Cambiar a `"./pages/Chats"`

### 11. **Lógica Duplicada en Home.jsx**
- **Ubicación**: `src/frontend/src/pages/Home.jsx` líneas 12-14 y 16-18
- **Problema**: Dos timers haciendo lo mismo (navegar después de 4.5 segundos)
- **Impacto**: Comportamiento confuso y redundante
- **Solución**: Eliminar uno de los timers

### 12. **Variable No Utilizada en Home.jsx**
- **Ubicación**: `src/frontend/src/pages/Home.jsx` línea 9
- **Problema**: `TIEMPO_ESPERA_MS` definida pero solo usada una vez
- **Solución**: Usar la constante en ambos lugares o simplificar

### 13. **Error No Mostrado en Login.jsx**
- **Ubicación**: `src/frontend/src/pages/Login.jsx` línea 94
- **Problema**: `{error && <p>...</p>}` pero el contenido del `<p>` está vacío
- **Impacto**: Errores no se muestran al usuario
- **Solución**: Mostrar `{error}` dentro del párrafo

### 14. **Variable No Utilizada en Login.jsx**
- **Ubicación**: `src/frontend/src/pages/Login.jsx` línea 8
- **Problema**: `GOOGLE_AUTH_URL` se define pero nunca se usa
- **Impacto**: Autenticación con Google no implementada en el frontend
- **Solución**: Implementar botón de login con Google

## 🟡 Problemas de Configuración

### 15. **Falta Configuración de Passport en index.js**
- **Ubicación**: `src/backend/index.js`
- **Problema**: Passport configurado pero no inicializado en Express
- **Impacto**: Autenticación con Google no funcionará
- **Solución**: Agregar `app.use(passport.initialize())` y `app.use(session(...))`

### 16. **CORS Demasiado Permisivo**
- **Ubicación**: `src/backend/index.js` línea 25
- **Problema**: `app.use(cors())` sin configuración permite cualquier origen
- **Riesgo**: Vulnerabilidad CSRF
- **Solución**: Configurar orígenes permitidos específicamente

### 17. **Falta Manejo de Errores Global**
- **Ubicación**: `src/backend/index.js`
- **Problema**: No hay middleware de manejo de errores global
- **Impacto**: Errores no manejados pueden crashear el servidor
- **Solución**: Agregar error handler middleware

### 18. **Falta Validación de Variables de Entorno**
- **Ubicación**: `src/backend/index.js`
- **Problema**: No se valida que las variables de entorno existan
- **Impacto**: Errores crípticos si faltan variables
- **Solución**: Validar variables críticas al inicio

## 🟢 Mejoras Recomendadas

### 19. **Falta Documentación de .env**
- **Problema**: No hay archivo `.env.example` para guiar la configuración
- **Solución**: Crear `.env.example` con todas las variables necesarias

### 20. **Falta Validación de Inputs**
- **Problema**: No hay validación de datos de entrada en controladores
- **Riesgo**: Inyección SQL, XSS, datos inválidos
- **Solución**: Implementar validación con Joi o Zod

### 21. **Passwords Sin Hash en Algunos Flujos**
- **Problema**: Verificar que todos los passwords se hashean con bcrypt
- **Solución**: Auditar authServices.js

### 22. **Falta Rate Limiting**
- **Problema**: No hay protección contra ataques de fuerza bruta
- **Solución**: Implementar express-rate-limit

### 23. **Falta Helmet para Seguridad**
- **Problema**: Headers HTTP no están asegurados
- **Solución**: Implementar helmet.js

### 24. **Estructura de Carpetas de Uploads**
- **Ubicación**: `src/backend/index.js` línea 30
- **Problema**: Carpeta uploads no está en .gitignore
- **Solución**: Agregar a .gitignore y crear en deploy

## 📋 Resumen de Prioridades

### Prioridad 1 (Crítico - Seguridad)
1. Crear archivos .env y mover credenciales
2. Regenerar todas las credenciales expuestas
3. Configurar CORS correctamente
4. Agregar validación de inputs

### Prioridad 2 (Alto - Funcionalidad)
5. Corregir error en postServices.js (Prisma vs prisma)
6. Corregir inconsistencias en postControllers.js
7. Configurar Passport correctamente en index.js
8. Corregir importación de Chats en App.jsx

### Prioridad 3 (Medio - Calidad)
9. Eliminar código de debug
10. Eliminar rutas duplicadas
11. Corregir errores tipográficos
12. Limpiar dependencias incorrectas en frontend
13. Mostrar errores correctamente en Login.jsx

### Prioridad 4 (Bajo - Mejoras)
14. Simplificar lógica en Home.jsx
15. Implementar botón de Google login
16. Agregar .env.example
17. Implementar rate limiting y helmet
