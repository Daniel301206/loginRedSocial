# ⚠️ ADVERTENCIA DE SEGURIDAD CRÍTICA

## 🔴 Credenciales Comprometidas

Las siguientes credenciales han sido expuestas públicamente y **DEBEN ser regeneradas inmediatamente**:

### Base de Datos PostgreSQL (Neon)
- **URL de conexión completa expuesta**
- **Acción requerida**: 
  1. Acceder a la consola de Neon
  2. Regenerar la contraseña de la base de datos
  3. Actualizar `DATABASE_URL` en el archivo `.env`

### Google OAuth
- **Client ID**: `324004318435-uea1q1s85304hpr871fe70ppc7uh1saf.apps.googleusercontent.com`
- **Client Secret**: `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`
- **Acción requerida**:
  1. Acceder a Google Cloud Console
  2. Ir a "APIs & Services" > "Credentials"
  3. Regenerar el Client Secret
  4. Actualizar `CLIENT_SECRET` en el archivo `.env`

### Gmail App Password
- **Email**: `daniel3012riberr@gmail.com`
- **App Password**: `iprhewrpyzyiduep`
- **Acción requerida**:
  1. Acceder a la cuenta de Gmail
  2. Ir a "Seguridad" > "Contraseñas de aplicaciones"
  3. Revocar la contraseña actual
  4. Generar una nueva contraseña de aplicación
  5. Actualizar `EMAIL_PASSWORD` y `SMTP_PASS` en el archivo `.env`

### Secretos JWT y Session
- **JWT_SECRET**: `daniel45123123` (muy débil)
- **SESSION_SECRET**: `daniel45123123` (muy débil)
- **Acción requerida**:
  1. Generar secretos fuertes aleatorios (mínimo 32 caracteres)
  2. Usar un generador seguro como: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
  3. Actualizar ambos secretos en el archivo `.env`

## 📋 Pasos Inmediatos

### 1. Regenerar Todas las Credenciales
Sigue las instrucciones anteriores para cada servicio.

### 2. Actualizar Variables de Entorno
Después de regenerar las credenciales, actualiza los archivos:
- `src/backend/.env`
- `src/frontend/.env`

### 3. Verificar .gitignore
Asegúrate de que `.env` está en `.gitignore` para evitar futuros commits accidentales.

### 4. Limpiar Historial de Git (si aplica)
Si estas credenciales fueron commiteadas a un repositorio Git:

```bash
# ADVERTENCIA: Esto reescribe el historial de Git
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch src/backend/.env" \
  --prune-empty --tag-name-filter cat -- --all

# Forzar push (solo si es tu repositorio personal)
git push origin --force --all
```

### 5. Notificar al Equipo
Si trabajas en equipo, notifica a todos los miembros sobre el cambio de credenciales.

## 🛡️ Mejores Prácticas de Seguridad

### Nunca Commitear Credenciales
- Siempre usar archivos `.env` para credenciales
- Mantener `.env` en `.gitignore`
- Usar `.env.example` como plantilla (sin valores reales)

### Usar Secretos Fuertes
```bash
# Generar JWT_SECRET fuerte
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Generar SESSION_SECRET fuerte
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Rotar Credenciales Regularmente
- Cambiar secretos cada 3-6 meses
- Cambiar inmediatamente si hay sospecha de compromiso

### Usar Variables de Entorno en Producción
- En producción, usar variables de entorno del servidor
- Nunca usar archivos `.env` en producción
- Considerar servicios como AWS Secrets Manager o HashiCorp Vault

## 📞 Recursos Adicionales

- [Google Cloud Console](https://console.cloud.google.com/)
- [Neon Console](https://console.neon.tech/)
- [Gmail App Passwords](https://myaccount.google.com/apppasswords)
- [OWASP Security Guidelines](https://owasp.org/)

## ✅ Checklist de Seguridad

- [ ] Regenerar contraseña de base de datos
- [ ] Regenerar Google OAuth Client Secret
- [ ] Regenerar Gmail App Password
- [ ] Generar JWT_SECRET fuerte
- [ ] Generar SESSION_SECRET fuerte
- [ ] Actualizar archivos .env
- [ ] Verificar .gitignore
- [ ] Limpiar historial de Git (si aplica)
- [ ] Notificar al equipo
- [ ] Probar la aplicación con nuevas credenciales

---

**Fecha de detección**: 22 de noviembre de 2025  
**Severidad**: CRÍTICA  
**Estado**: PENDIENTE DE ACCIÓN
