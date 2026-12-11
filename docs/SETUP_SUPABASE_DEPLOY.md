# Cartagena Viva — Turismo Justo & Seguro

Plataforma web intermediaria (modelo tipo Rappi) enfocada en **Agencias de Turismo** y **Gastrobares** de Cartagena de Indias, con tarifas fijas protegidas (COP / USD), comprobantes digitales QR (`CV-XXXX`), auditoría ciudadana en 4 dimensiones y buzón PQRS.

## Estructura del Proyecto

- `index.html` — Aplicación web autocontenida (HTML5, Tailwind CSS CDN, Font Awesome, QRCode.js, Chart.js y `@supabase/supabase-js@2`).
- `supabase/schema.sql` — Script SQL para crear las tablas (`merchants`, `qr_locations`, `bookings`, `audits`) y políticas RLS en Supabase.
- `docs/contexto_completo_cartagena_viva.md` — Documento maestro de contexto, arquitectura y estado del proyecto.

## Configuración de Supabase

1. Crea un proyecto en [Supabase](https://supabase.com/).
2. Abre **SQL Editor -> New Query**, pega el contenido de `supabase/schema.sql` y ejecútalo.
3. Ve a **Project Settings -> API** y copia tu **Project URL** y tu **anon public key**.
4. En `index.html`, reemplaza los valores de:
   ```js
   const SUPABASE_URL = "PEGA_AQUI_TU_PROJECT_URL";
   const SUPABASE_ANON_KEY = "PEGA_AQUI_TU_ANON_PUBLIC_KEY";
   ```
   *(Mientras no se configuren estas credenciales, la app funciona automáticamente con persistencia local en `localStorage` bajo la clave `cartagenaVivaPlacesV3`.)*

## Despliegue Gratuito

- **Netlify Drop:** Arrastra esta carpeta en [Netlify Drop](https://app.netlify.com/drop) para publicar `index.html`.
- **Vercel:** Sube el proyecto a GitHub e impórtalo en [Vercel](https://vercel.com) como sitio estático.

## Accesos de Prueba

- **Panel Creadores:** PIN `2026`.
