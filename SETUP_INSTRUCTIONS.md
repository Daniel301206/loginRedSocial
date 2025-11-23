# Instrucciones de Configuración - Red Social

## 📋 Requisitos Previos

- **Node.js**: versión 18 o superior
- **PostgreSQL**: Base de datos (recomendado: Neon, Supabase o local)
- **Cuenta de Google Cloud**: Para OAuth
- **Cuenta de Gmail**: Para envío de emails

## 🚀 Instalación

### 1. Clonar el Repositorio

```bash
git clone <url-del-repositorio>
cd Red-Social-main
```

### 2. Instalar Dependencias

#### Backend
```bash
cd src/backend
npm install
```

#### Frontend
```bash
cd src/frontend
npm install
```

## ⚙️ Configuración

### 1. Variables de Entorno del Backend

Crea el archivo `src/backend/.env` basándote en `src/backend/.env.example`:

```env
# Database Configuration
DATABASE_URL='postgresql://usuario:contraseña@host:puerto/database?sslmode=require'

# Server Configuration
PORT=3000
NODE_ENV=development

# Frontend URL (for CORS and redirects)
FRONTEND_URL=http://localhost:5173

# Google OAuth Configuration
CLIENT_ID=tu-client-id.apps.googleusercontent.com
CLIENT_SECRET=tu-client-secret

# Session Configuration
SESSION_SECRET=tu-session-secret-aleatorio-fuerte

# JWT Configuration
JWT_SECRET=tu-jwt-secret-aleatorio-fuerte
JWT_EXPIRES_IN=3h

# Email Configuration (Gmail)
EMAIL_USER=tu-email@gmail.com
EMAIL_PASSWORD=tu-app-password-de-gmail

# SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu-email@gmail.com
SMTP_PASS=tu-app-password-de-gmail
```

### 2. Variables de Entorno del Frontend

Crea el archivo `src/frontend/.env` basándote en `src/frontend/.env.example`:

```env
# Backend API URL
VITE_API_URL=http://localhost:3000

# Google OAuth Configuration
VITE_CLIENTE_GOOGLE_ID=tu-client-id.apps.googleusercontent.com
VITE_GOOGLE_AUTH_URL=http://localhost:3000/api/auth/google
```

### 3. Configurar Base de Datos

#### Opción A: Usar Neon (Recomendado)

1. Crear cuenta en [Neon](https://neon.tech/)
2. Crear un nuevo proyecto
3. Copiar la URL de conexión
4. Pegar en `DATABASE_URL` en el archivo `.env`

#### Opción B: PostgreSQL Local

```bash
# Instalar PostgreSQL
# En Ubuntu/Debian:
sudo apt-get install postgresql

# Crear base de datos
sudo -u postgres createdb redsocial

# Crear usuario
sudo -u postgres createuser -P usuario_redsocial

# URL de conexión:
DATABASE_URL='postgresql://usuario_redsocial:contraseña@localhost:5432/redsocial'
```

### 4. Ejecutar Migraciones de Prisma

```bash
cd src/backend
npx prisma generate
npx prisma migrate dev --name init
```

### 5. Configurar Google OAuth

1. Ir a [Google Cloud Console](https://console.cloud.google.com/)
2. Crear un nuevo proyecto o seleccionar uno existente
3. Habilitar "Google+ API"
4. Ir a "Credenciales" > "Crear credenciales" > "ID de cliente de OAuth 2.0"
5. Configurar pantalla de consentimiento
6. Agregar URIs autorizadas:
   - **Orígenes autorizados**: `http://localhost:5173`
   - **URIs de redirección**: `http://localhost:3000/api/auth/google/callback`
7. Copiar Client ID y Client Secret
8. Pegar en los archivos `.env` correspondientes

### 6. Configurar Gmail para Envío de Emails

1. Ir a tu [Cuenta de Google](https://myaccount.google.com/)
2. Ir a "Seguridad"
3. Habilitar "Verificación en dos pasos" (si no está habilitada)
4. Ir a "Contraseñas de aplicaciones"
5. Generar una nueva contraseña para "Correo"
6. Copiar la contraseña de 16 caracteres
7. Pegar en `EMAIL_PASSWORD` y `SMTP_PASS` en el archivo `.env`

### 7. Generar Secretos Fuertes

```bash
# Generar JWT_SECRET
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Generar SESSION_SECRET
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copiar los valores generados y pegarlos en el archivo `.env`.

## 🏃 Ejecutar la Aplicación

### Modo Desarrollo

#### Terminal 1 - Backend
```bash
cd src/backend
npm run dev
```

El backend estará disponible en: `http://localhost:3000`  
Documentación API (Swagger): `http://localhost:3000/api-docs`

#### Terminal 2 - Frontend
```bash
cd src/frontend
npm run dev
```

El frontend estará disponible en: `http://localhost:5173`

## 🧪 Probar la Aplicación

### 1. Registro de Usuario
1. Abrir `http://localhost:5173`
2. Hacer clic en "Regístrate aquí"
3. Completar el formulario
4. Verificar que se crea el usuario

### 2. Login Tradicional
1. Ir a la página de login
2. Ingresar email y contraseña
3. Verificar que se redirige correctamente

### 3. Login con Google
1. Hacer clic en "Iniciar sesión con Google"
2. Seleccionar cuenta de Google
3. Verificar que se crea/actualiza el usuario

### 4. Crear Publicación
1. Iniciar sesión
2. Ir a la página de inicio
3. Crear una nueva publicación
4. Verificar que se guarda correctamente

## 📦 Estructura del Proyecto

```
Red-Social-main/
├── src/
│   ├── backend/
│   │   ├── config/          # Configuraciones (Passport, Email)
│   │   ├── controllers/     # Controladores de rutas
│   │   ├── middlewares/     # Middlewares (Auth, Upload)
│   │   ├── prisma/          # Esquema y migraciones de Prisma
│   │   ├── routes/          # Definición de rutas
│   │   ├── services/        # Lógica de negocio
│   │   ├── utils/           # Utilidades (JWT, etc.)
│   │   ├── uploads/         # Archivos subidos
│   │   ├── .env             # Variables de entorno (NO COMMITEAR)
│   │   ├── .env.example     # Plantilla de variables
│   │   ├── index.js         # Punto de entrada
│   │   └── package.json     # Dependencias
│   │
│   └── frontend/
│       ├── src/
│       │   ├── assets/      # Imágenes y recursos
│       │   ├── components/  # Componentes reutilizables
│       │   ├── pages/       # Páginas de la aplicación
│       │   ├── Services/    # Servicios API
│       │   ├── App.jsx      # Componente principal
│       │   └── main.jsx     # Punto de entrada
│       ├── .env             # Variables de entorno (NO COMMITEAR)
│       ├── .env.example     # Plantilla de variables
│       └── package.json     # Dependencias
│
├── docs/                    # Documentación del proyecto
├── .gitignore              # Archivos ignorados por Git
├── ISSUES_FOUND.md         # Problemas encontrados y corregidos
├── SECURITY_WARNING.md     # Advertencias de seguridad
└── SETUP_INSTRUCTIONS.md   # Este archivo
```

## 🔧 Comandos Útiles

### Backend

```bash
# Modo desarrollo con auto-reload
npm run dev

# Generar cliente de Prisma
npm run prisma:generate

# Abrir Prisma Studio (GUI para la base de datos)
npm run prisma:studio

# Crear nueva migración
npx prisma migrate dev --name nombre_migracion

# Aplicar migraciones en producción
npx prisma migrate deploy
```

### Frontend

```bash
# Modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Previsualizar build de producción
npm run preview

# Ejecutar linter
npm run lint
```

## 🐛 Solución de Problemas

### Error: "Cannot find module '@prisma/client'"
```bash
cd src/backend
npm run prisma:generate
```

### Error: "Port 3000 already in use"
```bash
# Cambiar el puerto en src/backend/.env
PORT=3001
```

### Error: "CORS policy"
Verificar que `FRONTEND_URL` en `src/backend/.env` coincida con la URL del frontend.

### Error: "Invalid credentials" en Google OAuth
1. Verificar que las URIs de redirección estén correctamente configuradas en Google Cloud Console
2. Verificar que `CLIENT_ID` y `CLIENT_SECRET` sean correctos

### Error: "Authentication failed" en Gmail
1. Verificar que la verificación en dos pasos esté habilitada
2. Generar una nueva contraseña de aplicación
3. Usar la contraseña de aplicación, no la contraseña de la cuenta

## 🚀 Despliegue en Producción

### Backend (Ejemplo con Railway/Render)

1. Crear cuenta en [Railway](https://railway.app/) o [Render](https://render.com/)
2. Conectar repositorio de GitHub
3. Configurar variables de entorno
4. Configurar comando de inicio: `cd src/backend && npm start`
5. Agregar script en `package.json`:
   ```json
   "start": "node index.js"
   ```

### Frontend (Ejemplo con Vercel/Netlify)

1. Crear cuenta en [Vercel](https://vercel.com/) o [Netlify](https://netlify.com/)
2. Conectar repositorio de GitHub
3. Configurar directorio raíz: `src/frontend`
4. Configurar variables de entorno
5. Desplegar

### Actualizar URLs en Producción

1. Actualizar `FRONTEND_URL` en el backend con la URL de producción del frontend
2. Actualizar `VITE_API_URL` en el frontend con la URL de producción del backend
3. Actualizar URIs de redirección en Google Cloud Console

## 📚 Recursos Adicionales

- [Documentación de Prisma](https://www.prisma.io/docs)
- [Documentación de Express](https://expressjs.com/)
- [Documentación de React](https://react.dev/)
- [Documentación de Vite](https://vitejs.dev/)
- [Documentación de Passport.js](http://www.passportjs.org/)
- [Documentación de Tailwind CSS](https://tailwindcss.com/)

## 🆘 Soporte

Si encuentras problemas durante la configuración:

1. Revisa el archivo `ISSUES_FOUND.md` para problemas conocidos
2. Revisa el archivo `SECURITY_WARNING.md` para advertencias de seguridad
3. Verifica que todas las variables de entorno estén correctamente configuradas
4. Revisa los logs del backend y frontend para mensajes de error específicos

---

**Última actualización**: 22 de noviembre de 2025
