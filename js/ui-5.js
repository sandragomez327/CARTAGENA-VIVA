window.__uiChunks.push(`
<option value="Alerta Seguridad/Aseo">Alerta Seguridad/Aseo</option>
</select>
</div>
</div>
<!-- 4 Dimensions Rating -->
<div class="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-2.5">
<div class="flex items-center justify-between text-xs font-bold">
<span id="dim1Label">1. Transparencia de Precio</span>
<select id="ratePrice" class="bg-white border border-slate-300 rounded-lg px-2 py-1 font-extrabold text-navy-900">
<option value="5">⭐⭐⭐⭐⭐ (5)</option>
<option value="4">⭐⭐⭐⭐ (4)</option>
<option value="3">⭐⭐⭐ (3)</option>
<option value="2">⭐⭐ (2)</option>
<option value="1">⭐ (1)</option>
</select>
</div>
<div class="flex items-center justify-between text-xs font-bold">
<span id="dim2Label">2. Seguridad en la Zona</span>
<select id="rateSecurity" class="bg-white border border-slate-300 rounded-lg px-2 py-1 font-extrabold text-navy-900">
<option value="5">⭐⭐⭐⭐⭐ (5)</option>
<option value="4">⭐⭐⭐⭐ (4)</option>
<option value="3">⭐⭐⭐ (3)</option>
<option value="2">⭐⭐ (2)</option>
<option value="1">⭐ (1)</option>
</select>
</div>
<div class="flex items-center justify-between text-xs font-bold">
<span id="dim3Label">3. Limpieza y Aseo</span>
<select id="rateClean" class="bg-white border border-slate-300 rounded-lg px-2 py-1 font-extrabold text-navy-900">
<option value="5">⭐⭐⭐⭐⭐ (5)</option>
<option value="4">⭐⭐⭐⭐ (4)</option>
<option value="3">⭐⭐⭐ (3)</option>
<option value="2">⭐⭐ (2)</option>
<option value="1">⭐ (1)</option>
</select>
</div>
<div class="flex items-center justify-between text-xs font-bold">
<span id="dim4Label">4. Estado Estructural</span>
<select id="rateStructure" class="bg-white border border-slate-300 rounded-lg px-2 py-1 font-extrabold text-navy-900">
<option value="5">⭐⭐⭐⭐⭐ (5)</option>
<option value="4">⭐⭐⭐⭐ (4)</option>
<option value="3">⭐⭐⭐ (3)</option>
<option value="2">⭐⭐ (2)</option>
<option value="1">⭐ (1)</option>
</select>
</div>
</div>
<div>
<label id="lblAuditComment" class="block text-xs font-bold text-slate-700 mb-1">Comentario o Detalle PQRS</label>
<textarea id="auditComment" rows="2" placeholder="Cuéntanos cómo fue tu experiencia..." class="w-full p-2.5 rounded-xl border border-slate-300 text-xs"></textarea>
</div>
<button id="btnSubmitAudit" type="submit" class="w-full bg-navy-900 hover:bg-navy-800 text-white font-extrabold py-3 rounded-xl text-sm shadow transition">
Enviar Calificación QR
</button>
</form>
</div>
</div>
<!-- 3. Official Reference Prices Modal -->
<div id="priceGuideModal" class="fixed inset-0 bg-navy-950/75 backdrop-blur-sm z-50 hidden items-center justify-center p-4">
<div class="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
<div class="flex items-center justify-between border-b border-slate-100 pb-3">
<div class="flex items-center gap-2">
<i class="fa-solid fa-scale-balanced text-solar-600 text-lg"></i>
<h3 id="modalPriceTitle" class="text-lg font-extrabold text-navy-900">Tarifas Oficiales de Referencia</h3>
</div>
<button onclick="closeModal('priceGuideModal')" class="text-slate-400 hover:text-navy-900 text-lg"><i class="fa-solid fa-xmark"></i></button>
</div>
<p id="modalPriceDesc" class="text-xs text-slate-600">Consulta los rangos justos vigentes en Cartagena para evitar cobros excesivos (TRM ref: $4.000 COP / USD):</p>
<div class="divide-y divide-slate-100 text-xs sm:text-sm">
<div class="py-2.5 flex justify-between font-semibold">
<span id="refItem1">Cóctel de camarones (12–16 oz)</span>
<span class="font-extrabold text-navy-900">$20.000 – $32.000 COP</span>
</div>
<div class="py-2.5 flex justify-between font-semibold">
<span id="refItem2">Caja surtida dulces típicos (Portal)</span>
<span class="font-extrabold text-navy-900">$16.000 – $25.000 COP</span>
</div>
<div class="py-2.5 flex justify-between font-semibold">
<span id="refItem3">Almuerzo típico / Pescado frito</span>
<span class="font-extrabold text-navy-900">$22.000 – $40.000 COP</span>
</div>
<div class="py-2.5 flex justify-between font-semibold">
<span id="refItem4">Cóctel clásico en gastrobar</span>
<span class="font-extrabold text-navy-900">$25.000 – $35.000 COP</span>
</div>
<div class="py-2.5 flex justify-between font-semibold">
<span id="refItem5">Tour gastronómico / cultural guiado</span>
<span class="font-extrabold text-navy-900">$45.000 – $95.000 COP</span>
</div>
</div>
<button id="btnPriceGotIt" onclick="closeModal('priceGuideModal')" class="w-full bg-navy-900 text-white font-bold py-2.5 rounded-xl text-sm">Entendido</button>
</div>
</div>
<!-- 4. Register New Ally Modal -->
<div id="newMerchantModal" class="fixed inset-0 bg-navy-950/75 backdrop-blur-sm z-50 hidden items-center justify-center p-4">
<div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
<div class="flex items-center justify-between border-b border-slate-100 pb-3">
<h3 class="text-lg font-extrabold text-navy-900">Registrar Agencia o Gastrobar</h3>
<button onclick="closeModal('newMerchantModal')" class="text-slate-400 hover:text-navy-900 text-lg"><i class="fa-solid fa-xmark"></i></button>
</div>
<form onsubmit="handleCreateMerchant(event)" class="space-y-3 text-xs sm:text-sm">
<div>
<label class="block text-xs font-bold text-slate-700 mb-1">Nombre del Establecimiento / Agencia *</label>
<input id="nmName" type="text" required placeholder="Ej: Terraza San Pedro" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300">
</div>
<div class="grid grid-cols-2 gap-3">
<div>
<label class="block text-xs font-bold text-slate-700 mb-1">Nicho *</label>
<select id="nmCategory" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white">
<option value="Gastrobares">Gastrobares</option>
<option value="Agencias de Turismo">Agencias de Turismo</option>
</select>
</div>
<div>
<label class="block text-xs font-bold text-slate-700 mb-1">Barrio / Sector *</label>
<select id="nmBarrio" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white">
<option value="Centro Histórico">Centro Histórico</option>
<option value="Getsemaní">Getsemaní</option>
<option value="Crespo y Bazurto">Crespo y Bazurto</option>
<option value="Daniel Lemaitre">Daniel Lemaitre</option>
<option value="Torices">Torices</option>
<option value="Paseo Bolívar">Paseo Bolívar</option>
</select>
</div>
</div>
<div>
<label class="block text-xs font-bold text-slate-700 mb-1">Descripción corta *</label>
<input id="nmBio" type="text" required placeholder="Especialidad, ambiente y compromiso de precios fijos" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300">
</div>
<div class="grid grid-cols-2 gap-3">
<div>
<label class="block text-xs font-bold text-slate-700 mb-1">Plan / Producto Inicial *</label>
<input id="nmFirstService" type="text" required placeholder="Ej: Combo Caribe" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300">
</div>
<div>
<label class="block text-xs font-bold text-slate-700 mb-1">Precio Fijo (COP) *</label>
<input id="nmFirstPrice" type="number" min="1000" required placeholder="35000" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300">
</div>
</div>
<button type="submit" class="w-full bg-caribe-500 hover:bg-caribe-400 text-navy-950 font-extrabold py-3 rounded-xl shadow transition">
Crear Perfil y Generar QR
</button>
</form>
</div>
</div>
<!-- Non-blocking Toast Notification -->
<div id="toastBox" class="fixed bottom-5 right-5 z-50 hidden bg-navy-900 text-white px-5 py-3.5 rounded-2xl shadow-xl border border-caribe-500/40 text-xs sm:text-sm font-bold flex items-center gap-2.5">
<i class="fa-solid fa-circle-check text-caribe-400 text-base"></i>
<span id="toastMessage">Acción completada</span>
</div>`
);
