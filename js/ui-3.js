window.__uiChunks.push(`
</div>
<form onsubmit="handleAddService(event)" class="grid grid-cols-1 sm:grid-cols-3 gap-3">
<div class="sm:col-span-2">
<label id="lblNewServiceName" class="block text-xs font-bold text-slate-700 mb-1">Nombre del Plan / Producto *</label>
<input id="newServiceName" type="text" required placeholder="Ej: Picada Caribeña + 2 Bebidas" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-caribe-600">
</div>
<div>
<label id="lblNewServicePrice" class="block text-xs font-bold text-slate-700 mb-1">Precio Fijo (COP) *</label>
<div class="flex gap-2">
<input id="newServicePrice" type="number" min="1000" step="500" required placeholder="45000" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-caribe-600">
<button id="btnAddService" type="submit" class="bg-navy-900 hover:bg-navy-800 text-white font-bold px-4 py-2.5 rounded-xl text-sm shrink-0 transition">
+ Añadir
</button>
</div>
</div>
</form>
<div id="merchantServicesList" class="divide-y divide-slate-100 pt-2">
</div>
</div>
<div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
<div>
<span id="allyAnalyticsTag" class="text-[11px] font-extrabold uppercase tracking-wider text-caribe-600">Analítica Exclusiva de tu Negocio</span>
<h3 id="allyAnalyticsTitle" class="text-lg font-extrabold text-navy-900">¿Qué piden tus clientes y por qué te eligen?</h3>
</div>
<span id="allyOnlyYouBadge" class="text-xs font-semibold text-slate-500"><i class="fa-solid fa-eye-slash mr-1"></i>Solo visible para ti</span>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
<div class="bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
<h4 id="chartDemandTitle" class="text-xs font-extrabold text-navy-900 uppercase tracking-wide text-center mb-3">Servicios / Productos Más Reservados</h4>
<div class="relative h-56">
<canvas id="merchantDemandChart"></canvas>
</div>
</div>
<div class="bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
<h4 id="chartReasonsTitle" class="text-xs font-extrabold text-navy-900 uppercase tracking-wide text-center mb-3">Motivos por los que te Eligen</h4>
<div class="relative h-56">
<canvas id="merchantReasonsChart"></canvas>
</div>
</div>
</div>
</div>
</div>
<div class="space-y-6">
<div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 text-center space-y-4">
<span id="qrPlacardBadge" class="inline-block bg-navy-900 text-caribe-400 text-[11px] font-extrabold uppercase px-3 py-1 rounded-full tracking-wider">Cartel QR Oficial</span>
<h3 id="qrCardMerchantName" class="text-lg font-extrabold text-navy-900">Los Carpinteros</h3>
<p id="qrPlacardDesc" class="text-xs text-slate-600">
Coloca este código QR en tus mesas, barra o punto de atención para que el visitante verifique tus precios y califique su experiencia.
</p>
<div class="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-5 flex flex-col items-center justify-center">
<div id="merchantQrContainer" class="bg-white p-3 rounded-xl shadow-sm"></div>
<p id="qrCardCodeLabel" class="text-[11px] font-mono font-bold text-slate-500 mt-3">cartagenaviva.co/aliado/m1</p>
</div>
<button onclick="downloadMerchantQr()" class="w-full bg-caribe-500 hover:bg-caribe-400 text-navy-950 font-extrabold text-sm py-3 rounded-xl shadow transition flex items-center justify-center gap-2">
<i class="fa-solid fa-download"></i>
<span id="btnDownloadQr">Descargar Cartel QR (PNG)</span>
</button>
</div>
<div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-3">
<h4 class="text-sm font-extrabold text-navy-900 flex items-center gap-2">
<i class="fa-solid fa-receipt text-solar-600"></i>
<span id="allyRecentBookingsTitle">Últimas Reservas en tu Local</span>
</h4>
<div id="merchantRecentBookings" class="space-y-2.5 text-xs">
</div>
</div>
</div>
</div>
</section>
<!-- ========================================================= -->
<!-- TAB 3: VISTA CREADORES ("PANEL CREADORES" - PIN 2026)     -->
<!-- ========================================================= -->
<section id="tab-creadores" class="tab-content space-y-6">
<div id="creatorsLockScreen" class="max-w-md mx-auto bg-white rounded-3xl p-8 shadow-md border border-slate-200 text-center space-y-4 my-8">
<div class="w-16 h-16 bg-navy-900 text-caribe-400 rounded-2xl flex items-center justify-center text-2xl mx-auto shadow">
<i class="fa-solid fa-shield-halved"></i>
</div>
<h2 id="creatorsLockTitle" class="text-xl font-extrabold text-navy-900">Panel Exclusivo Equipo Creador</h2>
<p id="creatorsLockDesc" class="text-xs sm:text-sm text-slate-600">
Acceso restringido para monitorear satisfacción global por barrios, auditorías QR, PQRS, comisiones de intermediación y gestión de lugares activos.
</p>
<form onsubmit="unlockCreatorsPanel(event)" class="space-y-3 pt-2">
<input id="creatorsPinInput" type="password" maxlength="6" placeholder="Ingresa PIN de administrador (2026)" class="w-full text-center tracking-widest font-bold text-lg px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-navy-900">
<button id="btnUnlockCreators" type="submit" class="w-full bg-navy-900 hover:bg-navy-800 text-white font-extrabold text-sm py-3 rounded-xl shadow transition">
Desbloquear Panel Creadores
</button>
</form>
</div>
<div id="creatorsDashboard" class="hidden space-y-6">
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
<div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
<span class="text-xs font-bold text-slate-500">Reservas Intermediadas</span>
<div id="kpiBookingsCount" class="text-2xl font-extrabold text-navy-900 mt-1">3</div>
<span class="text-[11px] text-emerald-600 font-semibold"><i class="fa-solid fa-arrow-trend-up"></i> Modelo tipo Rappi activo</span>
</div>
<div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
<span class="text-xs font-bold text-slate-500">Volumen Transaccionado</span>
<div id="kpiGrossVolume" class="text-2xl font-extrabold text-navy-900 mt-1">$341.000</div>
<span id="kpiCommissionEst" class="text-[11px] text-caribe-700 font-semibold">Comisión est. (10%): $34.100</span>
</div>
<div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
<span class="text-xs font-bold text-slate-500">Auditorías QR & PQRS</span>
<div id="kpiAuditsCount" class="text-2xl font-extrabold text-navy-900 mt-1">4</div>
<span class="text-[11px] text-solar-600 font-semibold">4 dimensiones medidas</span>
</div>
<div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
<span class="text-xs font-bold text-slate-500">Aliados Activos</span>
<div id="kpiMerchantsCount" class="text-2xl font-extrabold text-navy-900 mt-1">9</div>
<span class="text-[11px] text-slate-500 font-semibold">Agencias y Gastrobares</span>
</div>
</div>
<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
<div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
<h3 class="text-base font-extrabold text-navy-900 mb-1">Índice Global de Calidad Urbana (4 Dimensiones)</h3>
<p class="text-xs text-slate-500 mb-4">Promedio consolidado de las calificaciones QR en Cartagena (escala 1 a 5).</p>
<div class="relative h-64">
<canvas id="cityDimensionsChart"></canvas>
</div>
</div>
<div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
<h3 class="text-base font-extrabold text-navy-900 mb-1">Distribución de PQRS Recibidas</h3>
<p class="text-xs text-slate-500 mb-4">Clasificación de reportes ciudadanos y turísticos recolectados vía QR.</p>
<div class="relative h-64">
<canvas id="cityPqrsChart"></canvas>
</div>
</div>
</div>
<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">`
);
