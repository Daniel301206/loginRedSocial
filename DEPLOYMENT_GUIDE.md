# 🚀 Guía de Despliegue - Proyecto Red Social

Este proyecto está configurado para ser desplegado como una aplicación Full-Stack (Backend Node.js + Frontend React/Vite).

## 🎯 Estrategia de Despliegue Recomendada

Se recomienda separar el despliegue del Backend y el Frontend:

| Componente | Plataforma Recomendada | Notas |
| :--- | :--- | :--- |
| **Backend (Node.js/Express)** | **Railway** o **Render** | Ideal para aplicaciones Node.js con base de datos. |
| **Frontend (React/Vite)** | **Vercel** o **Netlify** | Ideal para sitios estáticos y aplicaciones React. |

## ⚙️ Pasos de Configuración Pre-Despliegue

### 1. Configuración de la Base de Datos (Supabase)

La `DATABASE_URL` en `src/backend/.env` ha sido actualizada con la URL de Supabase y la contraseña proporcionada.

**Acción Requerida**: Aplicar el esquema de Prisma a tu base de datos de Supabase.

1.  **Instalar la CLI de Supabase** (si no lo has hecho):
    ```bash
    npm install -g supabase
    ```
2.  **Vincular tu proyecto local** (ejecutar en la raíz del proyecto `Red-Social-main`):
    ```bash
    supabase login
    supabase link --project-ref hwznxdepwpadqnyzfgjb
    ```
3.  **Aplicar las migraciones de Prisma** (ejecutar en `src/backend`):
    ```bash
    cd src/backend
    npx prisma migrate deploy
    ```
    *Nota: Si tienes problemas, puedes intentar usar `npx prisma db push` para sincronizar el esquema.*

### 2. Configuración de Variables de Entorno en la Plataforma

**IMPORTANTE**: Nunca subas el archivo `.env` a tu repositorio Git. En su lugar, configura estas variables directamente en la interfaz de tu plataforma de despliegue (Railway, Render, Vercel, etc.).

| Variable | Valor | Notas |
| :--- | :--- | :--- |
| `DATABASE_URL` | `postgresql://postgres:fernanfloo123@db.hwznxdepwpadqnyzfgjb.supabase.co:5432/postgres` | **¡Reemplaza la contraseña si la cambias!** |
| `FRONTEND_URL` | URL de tu Frontend desplegado (ej. `https://mi-frontend.vercel.app`) | Necesario para CORS y redirecciones de Google OAuth. |
| `CLIENT_ID` | Tu Google Client ID | |
| `CLIENT_SECRET` | Tu Google Client Secret | |
| `SESSION_SECRET` | Secreto fuerte y aleatorio | |
| `JWT_SECRET` | Secreto fuerte y aleatorio | |
| `EMAIL_USER` | Tu email de envío | |
| `EMAIL_PASSWORD` | Tu contraseña de aplicación de Gmail | |
| `PORT` | `3000` (o el puerto que asigne la plataforma) | |

## 🚀 Despliegue del Backend (Railway/Render)

1.  **Crea un repositorio Git** con el contenido de la carpeta `Red-Social-main`.
2.  **Conecta tu cuenta de Railway/Render** a tu repositorio.
3.  **Configura el servicio**:
    - **Directorio Raíz**: `Red-Social-main/src/backend`
    - **Comando de Build**: `npm install`
    - **Comando de Inicio**: `npm start` (o `web: cd src/backend && npm start` si usas el `Procfile` en la raíz)
4.  **Configura las Variables de Entorno** (ver tabla arriba).
5.  **Despliega**. Una vez desplegado, obtendrás la URL del Backend (ej. `https://mi-backend.railway.app`).

## 🌐 Despliegue del Frontend (Vercel/Netlify)

1.  **Conecta tu cuenta de Vercel/Netlify** a tu repositorio.
2.  **Configura el servicio**:
    - **Directorio Raíz**: `Red-Social-main/src/frontend`
    - **Comando de Build**: `npm run build`
    - **Directorio de Salida**: `dist`
3.  **Configura las Variables de Entorno (Vite)**:
    - `VITE_API_URL`: URL de tu Backend desplegado (ej. `https://mi-backend.railway.app`)
    - `VITE_CLIENTE_GOOGLE_ID`: Tu Google Client ID
    - `VITE_GOOGLE_AUTH_URL`: URL de tu Backend + ruta de Google Auth (ej. `https://mi-backend.railway.app/api/auth/google`)
4.  **Despliega**. Una vez desplegado, obtendrás la URL del Frontend (ej. `https://mi-frontend.vercel.app`).

## 🔑 Actualización Final de Google OAuth

Después de desplegar el Backend y el Frontend, **DEBES** actualizar las URLs de redirección en tu Google Cloud Console:

1.  **Orígenes de JavaScript autorizados**: Agrega la URL de tu Frontend (ej. `https://mi-frontend.vercel.app`)
2.  **URIs de redirección autorizados**: Agrega la URL de tu Backend + callback (ej. `https://mi-backend.railway.app/api/auth/google/callback`)

---
**¡El proyecto está listo para ser subido a tu repositorio y desplegado!**
