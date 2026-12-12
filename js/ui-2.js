window.__uiChunks.push(`
<span id="heroMotto">"Lo que no se mide no se mejora" • Intermediación Transparente</span>
</div>
<h1 id="heroTitle" class="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
Disfruta Cartagena con precios fijos y lugares verificados
</h1>
<p id="heroDesc" class="text-sm sm:text-base text-slate-200 leading-relaxed">
Compara planes en <strong>Agencias de Turismo</strong> y <strong>Gastrobares</strong>, reserva directo con tarifa protegida tipo Rappi y califica cada lugar escaneando su código QR.
</p>
<div class="flex flex-col sm:flex-row gap-2.5 pt-2">
<div class="relative flex-1">
<i class="fa-solid fa-magnifying-glass text-slate-400 absolute left-3.5 top-3.5"></i>
<input id="searchInput" type="text" oninput="handleSearch(this.value)" placeholder="Buscar Los Carpinteros, Yo Amo Bazurto, Tu Candela, arepas, cócteles..." class="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-navy-900 text-sm font-medium shadow-md focus:outline-none focus:ring-2 focus:ring-caribe-500">
</div>
<button onclick="openAuditModal('Punto Ciudadano Cartagena', 'Centro Histórico')" class="bg-solar-500 hover:bg-solar-400 text-navy-950 font-extrabold text-sm px-5 py-3 rounded-xl shadow-md transition flex items-center justify-center gap-2 shrink-0">
<i class="fa-solid fa-qrcode"></i>
<span id="btnHeroQr">Calificar QR / PQRS</span>
</button>
</div>
</div>
</div>
<!-- Exclusive Niche & Neighborhood Filter Bar -->
<div class="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
<div class="flex flex-wrap items-center gap-2">
<span id="lblNiches" class="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">Nichos:</span>
<button onclick="filterCategory('all')" id="cat-all" class="cat-pill bg-navy-900 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-xl transition">
<span id="lblCatAll">Todos</span> (<span id="countAll">9</span>)
</button>
<button onclick="filterCategory('Agencias de Turismo')" id="cat-Agencias de Turismo" class="cat-pill bg-slate-100 text-navy-900 hover:bg-slate-200 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl transition flex items-center gap-1.5">
<i class="fa-solid fa-compass text-caribe-600"></i>
<span id="lblCatAgencies">Agencias de Turismo</span>
</button>
<button onclick="filterCategory('Gastrobares')" id="cat-Gastrobares" class="cat-pill bg-slate-100 text-navy-900 hover:bg-slate-200 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl transition flex items-center gap-1.5">
<i class="fa-solid fa-utensils text-solar-600"></i>
<span id="lblCatGastro">Gastrobares</span>
</button>
</div>
<div class="flex items-center gap-2">
<i class="fa-solid fa-location-dot text-caribe-600"></i>
<select id="barrioFilter" onchange="handleBarrioChange(this.value)" class="bg-slate-50 border border-slate-300 text-navy-900 text-xs sm:text-sm font-bold rounded-xl px-3.5 py-2 focus:outline-none focus:border-caribe-600 cursor-pointer w-full md:w-auto">
<option id="optAllBarrios" value="all">Todos los barrios</option>
<option value="Centro Histórico">Centro Histórico</option>
<option value="Getsemaní">Getsemaní</option>
<option value="Crespo y Bazurto">Crespo y Bazurto</option>
<option value="Daniel Lemaitre">Daniel Lemaitre</option>
<option value="Torices">Torices</option>
<option value="Paseo Bolívar">Paseo Bolívar</option>
</select>
</div>
</div>
<!-- Non-Tourist Zones Discovery Space (Torices, Manga, Marbella - Max 20% OFF) -->
<div class="bg-gradient-to-r from-caribe-50 via-white to-amber-50 border border-caribe-200 rounded-3xl p-5 shadow-sm space-y-4">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
<div class="flex items-center gap-2.5">
<span class="bg-navy-900 text-caribe-400 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-lg tracking-wider shrink-0">Descubre Cartagena Local</span>
<h2 class="text-base sm:text-lg font-extrabold text-navy-900">Zonas no tan turísticas: Torices, Manga y Marbella</h2>
</div>
<span class="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3 py-1 rounded-full shrink-0">
<i class="fa-solid fa-tag"></i> Hasta 20% OFF en comidas y bebidas
</span>
</div>
<div id="localZonesGrid" class="grid grid-cols-1 md:grid-cols-3 gap-3">
</div>
</div>
<!-- Top 7 Tourist Spots Recommending Non-Tourist Zones (Top 3 + Ver más 4) -->
<div class="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-slate-200 space-y-4">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
<div>
<span class="text-[11px] font-extrabold uppercase tracking-wider text-caribe-600">Turismo Conectado</span>
<h2 class="text-lg sm:text-xl font-extrabold text-navy-900">Top 7 locales turísticos que más recomiendan zonas no turísticas</h2>
</div>
<button id="btnToggleTop7" onclick="toggleTop7More()" class="bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold px-4 py-2 rounded-xl transition shrink-0">
Ver más (4)
</button>
</div>
<div id="top7RecommendersGrid" class="grid grid-cols-1 md:grid-cols-3 gap-3">
</div>
<div id="top7MoreGrid" class="hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
</div>
</div>
<!-- Catalog Grid -->
<div id="catalogGrid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
<!-- Rendered dynamically via JS -->
</div>
<!-- Citywide QR Checkpoints & PQRS Section -->
<div class="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-5">
<div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
<div>
<span id="qrSectionTag" class="text-xs font-extrabold uppercase tracking-wider text-caribe-600">Medición Territorial en Tiempo Real</span>
<h2 id="qrSectionTitle" class="text-xl sm:text-2xl font-extrabold text-navy-900 mt-1">Puntos QR Ciudadanos y Buzón PQRS</h2>
<p id="qrSectionDesc" class="text-xs sm:text-sm text-slate-600 mt-1">
Simula el escaneo de cualquiera de nuestros puntos QR instalados en Cartagena para auditar <strong>Transparencia de Precio, Seguridad, Limpieza y Estado Estructural</strong>.
</p>
</div>
<div class="bg-navy-900 text-white px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 shrink-0">
<i class="fa-solid fa-quote-left text-solar-500"></i>
<span id="qrSectionMotto">Lo que no se mide no se mejora</span>
</div>
</div>
<div id="qrCheckpointsGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
<!-- Rendered dynamically via JS -->
</div>
</div>
</section>
<!-- ========================================================= -->
<!-- TAB 2: VISTA ALIADO ("PERFIL AGENCIA / GASTROBAR")        -->
<!-- ========================================================= -->
<section id="tab-aliado" class="tab-content space-y-6">
<div class="bg-navy-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-4">
<div>
<span id="allyPrivateBadge" class="inline-flex items-center gap-1.5 bg-caribe-500/20 text-caribe-300 text-xs font-bold px-3 py-1 rounded-full mb-2">
<i class="fa-solid fa-lock"></i> Espacio Privado del Aliado
</span>
<h2 id="allyMainTitle" class="text-2xl font-extrabold">Panel de Gestión y Analítica Propia</h2>
<p id="allyMainDesc" class="text-xs sm:text-sm text-slate-300 mt-1">
Administra tus precios fijos en COP, descarga tu cartel QR oficial y visualiza únicamente las métricas de tu negocio.
</p>
</div>
<div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 min-w-0 w-full lg:w-auto">
<select id="merchantSwitcher" onchange="switchActiveMerchant(this.value)" class="w-full sm:w-auto sm:max-w-[260px] truncate bg-navy-800 border border-navy-700 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl focus:outline-none focus:border-caribe-500">
</select>
<button onclick="openNewMerchantModal()" class="bg-solar-500 hover:bg-solar-400 text-navy-950 font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow transition flex items-center justify-center gap-1.5 shrink-0">
<i class="fa-solid fa-plus"></i>
<span id="btnRegisterAlly">Registrar Aliado</span>
</button>
</div>
</div>
<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
<div class="lg:col-span-2 space-y-6">
<div id="activeMerchantHeader" class="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
</div>
<div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
<div class="flex items-center justify-between">
<h3 class="text-base sm:text-lg font-extrabold text-navy-900 flex items-center gap-2">
<i class="fa-solid fa-tags text-caribe-600"></i>
<span id="allyPublishTitle">Publicar Plan, Plato o Cóctel con Precio Fijo</span>
</h3>
<span id="allyInstantBadge" class="text-[11px] font-bold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-lg border border-emerald-200">Visible al instante</span>`
);
