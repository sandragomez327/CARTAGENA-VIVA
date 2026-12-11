# Cartagena Viva — Turismo Justo & Seguro
**Documento Maestro de Contexto, Arquitectura y Estado del Proyecto**

---

## 1. Resumen Ejecutivo y Evolución del Proyecto
**Cartagena Viva** nació con el objetivo de resolver dos problemáticas críticas en el turismo de Cartagena de Indias: la **inconsistencia y abuso en los precios** y la **falta de medición sobre la seguridad, limpieza y estado estructural** de las zonas turísticas y comerciales.

### Evolución Estratégica
1. **Fase 1 (Prototipo Inicial — *Cartagena Conecta*):** Plataforma amplia con enfoque en precios justos, puntos QR ciudadanos, analítica y cumplimiento de Habeas Data.
2. **Fase 2 (Identidad Visual — *Cartagena Viva*):** Renovación de marca con logotipo oficial vectorial (cúpula colonial, sol dorado con 4 rayos y olas turquesa) y banner principal animado de la muralla y balcones de Cartagena.
3. **Fase 3 (Enfoque Depurado y Escalable — *Modelo Intermediario Tipo Rappi*):** Se depuró el alcance para concentrar el modelo de negocio exclusivamente en dos nichos de alto impacto y rentabilidad: **Agencias de Turismo** y **Gastrobares**, bajo la premisa central:
   > *"Lo que no se mide no se mejora"*

---

## 2. Modelo de Negocio y Propuesta de Valor
* **Rol de Intermediario Digital (Tipo Rappi):** El turista o visitante explora ofertas verificadas con precios fijos en **COP y USD** (TRM de referencia: `$4.000 COP`), reserva o solicita su plan/plato dentro de la plataforma y recibe un **Comprobante Digital con Código QR de Tarifa Protegida** (`CV-XXXX`), evitando sobrecostos al llegar al lugar.
* **Monetización:**
  * Comisión transparente por reserva efectiva intermediada (estimada en `10%` en el panel financiero).
  * Espacios discretos de publicidad para aliados destacados dentro de la plataforma.
* **Medición Territorial y PQRS:** Despliegue de códigos QR físicos en establecimientos y puntos estratégicos de la ciudad para evaluar en tiempo real 4 dimensiones clave (escala 1 a 5 estrellas):
  1. **Transparencia de Precio**
  2. **Seguridad en la Zona**
  3. **Limpieza y Aseo**
  4. **Estado Estructural**
* **Cumplimiento Legal:** Aviso explícito de protección de datos personales bajo la **Ley 1581 de 2012 (Habeas Data)**.

---

## 3. Identidad Visual y Experiencia de Usuario (UX/UI)
* **Paleta de Colores Oficial:**
  * Azul Marino Profundo: `#04244C` (institucional y confianza)
  * Turquesa / Cian Caribeño: `#00D8F6` (verificación y dinamismo)
  * Dorado Solar: `#FFB703` / `#FF8500` (calificaciones y llamados a la acción)
* **Internacionalización Completa (4 Idiomas en Vivo):** Traducción dinámica de toda la interfaz, tarjetas, filtros, modales, panel de aliados, panel de creadores y pie de página en **Español (ES)**, **Inglés (EN)**, **Francés (FR)** y **Portugués (PT)**.

---

## 4. Arquitectura Funcional por Roles (`cartagena_conecta.html`)

### A. Vista Turista / Usuario (`Explorar Cartagena`)
* **Buscador y Filtros:** Búsqueda instantánea por nombre, plato, sector o servicio; filtros exclusivos por nicho (*Agencias de Turismo* / *Gastrobares*) y por barrio.
* **Guía de Tarifas Oficiales de Referencia:** Modal accesible desde la barra superior con rangos de precios justos vigentes en Cartagena.
* **Flujo de Reserva Tipo Rappi:** Selección de cantidad/personas, cálculo automático en COP y USD, y generación instantánea de **Comprobante Digital QR**.
* **Puntos QR Ciudadanos y Buzón PQRS:** Simulador de escaneo QR por sectores con formulario de auditoría en 4 dimensiones y clasificación PQRS (*Felicitación, Sugerencia, Queja por sobrecosto, Alerta Seguridad/Aseo*).

### B. Vista Aliado (`Perfil Aliado — Agencia / Gastrobar`)
* **Gestión de Perfil y Carta (CRUD):** Selector de comercio activo, formulario de registro de nuevos aliados y publicación/eliminación de servicios o productos con precio fijo en COP visibles al instante.
* **Cartel QR Oficial Descargable:** Generación automática de código QR único (`cartagenaviva.co/aliado/{id}`) con descarga directa en formato **PNG** para imprimir y colocar en mesas o puntos de atención.
* **Analítica Privada (`Chart.js`):** Dos gráficos tipo pastel/dona exclusivos del negocio activo:
  1. *Servicios / Productos Más Reservados*.
  2. *Motivos por los que te Eligen*.

### C. Vista Equipo Creador (`Panel Creadores` — PIN `2026`)
* **Acceso Protegido:** Requiere PIN de administrador (`2026`).
* **KPIs Globales:** Reservas intermediadas, volumen bruto transaccionado, comisión estimada (10%), total de auditorías QR/PQRS y aliados activos.
* **Gráficos Globales (`Chart.js`):** Índice Global de Calidad Urbana (4 dimensiones) y Distribución de PQRS Recibidas.
* **Diagnóstico por Barrios y Gestión de Lugares:** Reporte de puntaje por sector y módulo CRUD para **eliminar aliados o puntos QR** con confirmación en dos pasos o restaurar los lugares iniciales.

---

## 5. Lugares Oficiales y Puntos QR Cargados

### Aliados Oficiales (9 Establecimientos)
1. **Los Carpinteros** — *Getsemaní* (`Gastrobares`)
2. **Y Q Mass Getsemaní** — *Getsemaní* (`Gastrobares`)
3. **Yo Amo Bazurto** — *Crespo y Bazurto* (`Agencias de Turismo`)
4. **Tu Candela** — *Centro Histórico* (`Gastrobares`)
5. **Portal de los Dulces** — *Centro Histórico* (`Gastrobares`)
6. **Dónde Ana** — *Daniel Lemaitre* (`Gastrobares`)
7. **Arepas Station** — *Torices* (`Gastrobares`)
8. **Chorizos Robinson** — *Paseo Bolívar* (`Gastrobares`)
9. **Cócteles de Camarones — La Glorieta** — *Centro Histórico* (`Gastrobares`)

### Puntos QR Ciudadanos Precargados (6 Sectores)
* `QR-GET-01`: Los Carpinteros & Y Q Mass — Getsemaní
* `QR-CEN-02`: Portal de los Dulces y La Glorieta — Centro Histórico
* `QR-BAZ-03`: Ruta Yo Amo Bazurto — Crespo y Bazurto
* `QR-LEM-04`: Dónde Ana — Sector Daniel Lemaitre
* `QR-TOR-05`: Arepas Station — Sector Torices
* `QR-BOL-06`: Chorizos Robinson — Paseo Bolívar

---

## 6. Arquitectura Técnica, Backend (Supabase) y Hosting Gratuito

### Stack Tecnológico
* **Frontend:** Archivo único autocontenido (`cartagena_conecta.html`) con HTML5, Tailwind CSS, Font Awesome, QRCode.js y Chart.js.
* **Persistencia Híbrida (Nube + Local):** Integrado con el SDK oficial `@supabase/supabase-js@2` para operaciones CRUD reales en PostgreSQL, con respaldo automático en `localStorage` (`cartagenaVivaPlacesV3`) si aún no se han pegado las credenciales.

### Script SQL para Crear la Base de Datos en Supabase
Ejecutar en **Supabase -> SQL Editor -> New Query**:

```sql
create table merchants (
  id text primary key,
  name text not null,
  category text not null,
  barrio text not null,
  icon text default 'fa-utensils',
  rating numeric default 5.0,
  reviews integer default 1,
  bio text,
  services jsonb default '[]'::jsonb,
  reasons jsonb default '[48, 28, 14, 10]'::jsonb,
  created_at timestamp with time zone default now()
);

create table qr_locations (
  id text primary key,
  place text not null,
  barrio text not null
);

create table bookings (
  code text primary key,
  merchant text not null,
  service text not null,
  qty integer not null,
  total integer not null,
  user_name text not null,
  created_at timestamp with time zone default now()
);

create table audits (
  id bigint generated always as identity primary key,
  target text not null,
  barrio text not null,
  pqrs_type text not null,
  price integer not null,
  security integer not null,
  clean integer not null,
  structure integer not null,
  comment text,
  created_at timestamp with time zone default now()
);

alter table merchants enable row level security;
alter table qr_locations enable row level security;
alter table bookings enable row level security;
alter table audits enable row level security;

create policy "CRUD publico merchants" on merchants for all using (true) with check (true);
create policy "CRUD publico qr" on qr_locations for all using (true) with check (true);
create policy "CRUD publico bookings" on bookings for all using (true) with check (true);
create policy "CRUD publico audits" on audits for all using (true) with check (true);
```

### Pasos para Despliegue Gratuito en Producción
1. **Conectar Supabase:** Reemplazar `SUPABASE_URL` y `SUPABASE_ANON_KEY` en el bloque `<script>` de `cartagena_conecta.html` con las llaves de *Project Settings -> API* en Supabase.
2. **Exportar y Renombrar:** Exportar el archivo HTML y guardarlo como `index.html` dentro de una carpeta.
3. **Publicar Gratis:** Arrastrar la carpeta en **[Netlify Drop](https://app.netlify.com/drop)** o subirla a un repositorio de GitHub conectado a **[Vercel](https://vercel.com)** para obtener una URL pública `https://` lista para generar los códigos QR físicos de Cartagena.

---

## 7. Próximos Pasos Sugeridos
* [ ] Pegar las credenciales de Supabase en `index.html` y subir el proyecto a Netlify/Vercel.
* [ ] Imprimir los carteles QR de los 9 aliados iniciales y realizar validación con usuarios reales en campo.
* [ ] Agregar autenticación individual con contraseña/PIN por aliado para blindar el acceso a cada perfil en producción.
