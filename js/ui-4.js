window.__uiChunks.push(`
<div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-3">
<h3 class="text-base font-extrabold text-navy-900">Diagnóstico por Barrios / Sectores</h3>
<div id="neighborhoodDiagnosticsList" class="space-y-2.5">
</div>
</div>
<div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-3">
<h3 class="text-base font-extrabold text-navy-900">Últimos Reportes PQRS y Calificaciones QR</h3>
<div id="recentAuditsFeed" class="space-y-2.5 max-h-80 overflow-y-auto pr-1">
</div>
</div>
</div>
<div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
<div>
<h3 class="text-base font-extrabold text-navy-900">Gestión de Lugares Activos</h3>
<p class="text-xs text-slate-500">Elimina cualquier aliado o punto QR que no desees mostrar en la plataforma.</p>
</div>
<button onclick="resetDefaultPlaces()" class="text-xs font-bold text-caribe-700 hover:underline">
Restaurar lugares iniciales
</button>
</div>
<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
<div>
<h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">Agencias y Gastrobares</h4>
<div id="manageMerchantsList" class="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
</div>
</div>
<div>
<h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">Puntos QR Ciudadanos</h4>
<div id="manageQrList" class="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
</div>
</div>
</div>
</div>
</div>
</section>
</main>
<!-- Footer with Habeas Data Notice -->
<footer class="bg-navy-950 text-slate-300 mt-12 border-t border-navy-800">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
<div class="text-center md:text-left space-y-1">
<p id="footerBrand" class="font-bold text-white">Cartagena Viva © 2026 — Turismo Justo, Seguro y Transparente</p>
<p id="footerSub" class="text-slate-400">Intermediación digital verificada para Agencias de Turismo y Gastrobares en Cartagena de Indias.</p>
</div>
<div class="bg-navy-900 border border-navy-800 px-4 py-2.5 rounded-xl text-center md:text-right max-w-md">
<p id="footerLawTitle" class="font-bold text-caribe-400"><i class="fa-solid fa-user-shield mr-1"></i> Protección de Datos — Ley 1581 de 2012 (Habeas Data)</p>
<p id="footerLawDesc" class="text-[11px] text-slate-400 mt-0.5">Tus datos de reserva y encuestas QR son tratados bajo confidencialidad para mejorar la calidad turística de Cartagena.</p>
</div>
</div>
</footer>
<!-- ========================================================= -->
<!-- MODALS (NO alert() OR confirm() USED ANYWHERE)            -->
<!-- ========================================================= -->
<!-- 1. Booking & Protected Fare Voucher Modal (Rappi-style flow) -->
<div id="bookingModal" class="fixed inset-0 bg-navy-950/75 backdrop-blur-sm z-50 hidden items-center justify-center p-4">
<div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
<div class="flex items-center justify-between border-b border-slate-100 pb-3">
<h3 id="modalBookingTitle" class="text-lg font-extrabold text-navy-900">Reserva con Tarifa Protegida</h3>
<button onclick="closeModal('bookingModal')" class="text-slate-400 hover:text-navy-900 text-lg"><i class="fa-solid fa-xmark"></i></button>
</div>
<div id="bookingFormStep" class="space-y-4">
<div class="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
<span id="bkMerchantName" class="text-xs font-extrabold text-caribe-700 uppercase"></span>
<h4 id="bkServiceName" class="text-base font-extrabold text-navy-900 mt-0.5"></h4>
<p id="bkUnitPrice" class="text-xs font-bold text-slate-600 mt-1"></p>
</div>
<div class="grid grid-cols-2 gap-3">
<div>
<label id="lblBkQty" class="block text-xs font-bold text-slate-700 mb-1">Cantidad / Personas</label>
<input id="bkQty" type="number" min="1" max="30" value="1" oninput="updateBookingTotal()" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold text-sm">
</div>
<div>
<label id="lblBkUser" class="block text-xs font-bold text-slate-700 mb-1">Tu Nombre *</label>
<input id="bkUserName" type="text" placeholder="Ej: Laura Gómez" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm">
</div>
</div>
<div class="bg-navy-900 text-white p-4 rounded-2xl flex items-center justify-between">
<div>
<span id="lblBkTotal" class="text-xs text-slate-300 block">Total Fijo Garantizado</span>
<span id="bkTotalUsd" class="text-xs font-bold text-caribe-400"></span>
</div>
<span id="bkTotalCop" class="text-xl font-extrabold text-solar-400"></span>
</div>
<button id="btnConfirmBooking" onclick="confirmBooking()" class="w-full bg-caribe-500 hover:bg-caribe-400 text-navy-950 font-extrabold py-3 rounded-xl shadow transition">
Confirmar y Generar Comprobante QR
</button>
</div>
<!-- Voucher Confirmation Step -->
<div id="bookingVoucherStep" class="hidden text-center space-y-4">
<div id="voucherBadge" class="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3 py-1 rounded-full">
<i class="fa-solid fa-circle-check"></i> Tarifa Oficial Bloqueada
</div>
<h4 id="voucherTitle" class="text-lg font-extrabold text-navy-900">Comprobante Digital de Reserva</h4>
<div class="bg-slate-50 border-2 border-dashed border-navy-900/20 rounded-2xl p-4 flex flex-col items-center">
<div id="voucherQrBox" class="bg-white p-2.5 rounded-xl shadow-sm"></div>
<p id="voucherCodeText" class="font-mono font-extrabold text-base text-navy-900 mt-2"></p>
<p id="voucherDetailsText" class="text-xs text-slate-600 mt-1"></p>
</div>
<p id="voucherHelpText" class="text-[11px] text-slate-500">Presenta este código al llegar al comercio o agencia para respetar el precio exacto sin sobrecostos.</p>
<div id="postPurchaseLocalOffer" class="hidden bg-gradient-to-r from-emerald-50 to-caribe-50 border border-emerald-200 rounded-2xl p-3 text-left space-y-1">
<div class="flex items-center justify-between gap-2">
<span class="text-[10px] font-extrabold uppercase text-emerald-700 tracking-wider">Beneficio por tu compra turística</span>
<span id="postOfferBadge" class="bg-emerald-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">15% OFF</span>
</div>
<p id="postOfferText" class="text-xs font-bold text-navy-900"></p>
<p id="postOfferCode" class="text-[11px] font-mono font-bold text-caribe-700"></p>
</div>
<button id="btnVoucherDone" onclick="closeModal('bookingModal')" class="w-full bg-navy-900 text-white font-bold py-2.5 rounded-xl text-sm">Listo</button>
</div>
</div>
</div>
<!-- 2. QR Audit & PQRS Modal (4 Dimensions) -->
<div id="auditModal" class="fixed inset-0 bg-navy-950/75 backdrop-blur-sm z-50 hidden items-center justify-center p-4">
<div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
<div class="flex items-center justify-between border-b border-slate-100 pb-3">
<div>
<span id="modalAuditTag" class="text-[11px] font-extrabold text-caribe-600 uppercase">Auditoría QR Ciudadana</span>
<h3 id="auditTargetLabel" class="text-base font-extrabold text-navy-900">Calificar Experiencia</h3>
</div>
<button onclick="closeModal('auditModal')" class="text-slate-400 hover:text-navy-900 text-lg"><i class="fa-solid fa-xmark"></i></button>
</div>
<form onsubmit="submitAuditForm(event)" class="space-y-3">
<div class="grid grid-cols-2 gap-2.5">
<div>
<label id="lblAuditBarrio" class="block text-xs font-bold text-slate-700 mb-1">Barrio / Sector</label>
<select id="auditBarrio" class="w-full p-2.5 rounded-xl border border-slate-300 font-semibold text-xs">
<option value="Centro Histórico">Centro Histórico</option>
<option value="Getsemaní">Getsemaní</option>
<option value="Crespo y Bazurto">Crespo y Bazurto</option>
<option value="Daniel Lemaitre">Daniel Lemaitre</option>
<option value="Torices">Torices</option>
<option value="Paseo Bolívar">Paseo Bolívar</option>
</select>
</div>
<div>
<label id="lblAuditPqrs" class="block text-xs font-bold text-slate-700 mb-1">Tipo de Reporte PQRS</label>
<select id="auditPqrsType" class="w-full p-2.5 rounded-xl border border-slate-300 font-semibold text-xs">
<option value="Felicitación">Felicitación</option>
<option value="Sugerencia">Sugerencia</option>
<option value="Queja por sobrecosto">Queja por sobrecosto</option>`
);
