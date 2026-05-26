# Guía de Seguridad - Variables de Entorno

## ✅ Lo que se ha asegurado

### Frontend (.env variables)
Las variables de entorno con prefijo `VITE_` son **públicas y seguras** para el frontend:
- `VITE_SUPABASE_URL` - URL del proyecto Supabase
- `VITE_SUPABASE_PROJECT_ID` - ID del proyecto
- `VITE_SUPABASE_PUBLISHABLE_KEY` - Clave pública anon

Aunque se llame "key", esta es la **clave anonimizadora de Supabase** (anon key) que está diseñada para ser pública y tiene permisos limitados.

### Backend (Funciones Deno)
Las variables sensibles del backend se manejan en **Supabase Secrets**:
- `SUPABASE_SERVICE_ROLE_KEY` - Clave administrativa (NUNCA pública)
- `CONTACT_WEBHOOK` - URL del webhook de contactos
- `Chatbot` - URL del webhook de n8n

## 🔐 Archivos protegidos

### .gitignore
El archivo `.env` ahora está **ignorado por Git** para que no se commitee accidentalmente.

Estos archivos NO se subirán al repositorio:
```
.env
.env.local
.env.*.local
```

### .env.example
Archivo de **plantilla** que SÍ va en el repositorio. Contiene:
- Nombres de variables requeridas
- Dónde obtener los valores
- SIN valores reales

## 📝 Para compartir el código

Cuando compartas el repositorio:

1. **Verifica que .env NO esté commiteado**
   ```bash
   git status
   ```

2. **Si accidentalmente fue commiteado, elimínalo del historio**
   ```bash
   git rm --cached .env
   git commit -m "Remove .env from repository"
   git push
   ```

3. **Otros desarrolladores deben:**
   - Copiar `.env.example` a `.env`
   - Rellenar con sus propias claves de Supabase

## 🔑 Cómo obtener las claves

1. Ve a [https://app.supabase.com/](https://app.supabase.com/)
2. Selecciona tu proyecto
3. Usa **Settings > API** para obtener:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY` (para VITE_SUPABASE_PUBLISHABLE_KEY)
   - `SUPABASE_PROJECT_ID`

## ⚠️ Importante

- **NUNCA** commiteéis archivos `.env` con valores reales
- **NUNCA** hardcodeéis claves de API en el código
- Las claves del backend van en **Supabase Dashboard > Secrets** (para funciones Deno)
- Rotad las claves si alguna se expone accidentalmente

## 🚀 Para producción

En el servidor de producción:
- Configura las variables de entorno en tu plataforma de hosting
- Usa variables de entorno del sistema operativo
- NO uses archivos `.env` en producción
