        // =========================================================
        // TAB 2: ALLY PRIVATE WORKSPACE & PIE CHARTS
        // =========================================================
        function switchActiveMerchant(id) {
            state.activeMerchantId = id;
            saveState();
            renderMerchantDashboard();
        }

        function renderMerchantDashboard() {
            const switcher = document.getElementById('merchantSwitcher');
            if (!state.merchants.length) {
                document.getElementById('activeMerchantHeader').innerHTML = `<p class="text-sm text-slate-500">No hay aliados registrados. Haz clic en "+ Registrar Aliado".</p>`;
                return;
            }
            if (!state.merchants.some(m => m.id === state.activeMerchantId)) {
                state.activeMerchantId = state.merchants[0].id;
            }

            switcher.innerHTML = state.merchants.map(m =>
                `<option value="${m.id}" ${m.id === state.activeMerchantId ? 'selected' : ''}>${m.name} (${m.barrio})</option>`
            ).join('');

            const merchant = state.merchants.find(m => m.id === state.activeMerchantId);
            if (!merchant) return;

            document.getElementById('activeMerchantHeader').innerHTML = `
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div class="flex items-center gap-3.5">
                        <div class="w-12 h-12 rounded-2xl bg-navy-900 text-caribe-400 flex items-center justify-center text-xl shrink-0">
                            <i class="fa-solid ${merchant.icon}"></i>
                        </div>
                        <div>
                            <div class="flex flex-wrap items-center gap-2">
                                <h3 class="text-lg font-extrabold text-navy-900">${merchant.name}</h3>
                                <span class="text-[11px] font-bold bg-caribe-50 text-caribe-700 px-2.5 py-0.5 rounded-lg border border-caribe-200">${merchant.category}</span>
                            </div>
                            <p class="text-xs text-slate-500 font-semibold mt-0.5"><i class="fa-solid fa-location-dot text-caribe-600 mr-1"></i>${merchant.barrio} • ⭐ ${Number(merchant.rating).toFixed(1)} (${merchant.reviews})</p>
                        </div>
                    </div>
                </div>
                <p class="text-xs text-slate-600 mt-3">${merchant.bio}</p>
            `;

            const listEl = document.getElementById('merchantServicesList');
            listEl.innerHTML = merchant.services.map(s => `
                <div class="py-3 flex items-center justify-between gap-3">
                    <div>
                        <p class="text-sm font-bold text-navy-900">${s.name}</p>
                        <p class="text-xs font-extrabold text-caribe-700">${formatCOP(s.price)} <span class="text-slate-400 font-normal">(${formatUSD(s.price)})</span></p>
                    </div>
                    <button onclick="deleteMerchantService('${s.id}')" class="text-xs font-bold text-rose-600 hover:bg-rose-50 px-3 py-1.5 rounded-lg transition">
                        <i class="fa-solid fa-trash-can mr-1"></i>Quitar
                    </button>
                </div>
            `).join('');

            const allyQrUrl = `${window.location.origin}/?aliado=${encodeURIComponent(merchant.id)}`;
            document.getElementById('qrCardMerchantName').textContent = merchant.name;
            document.getElementById('qrCardCodeLabel').textContent = `${window.location.host}/?aliado=${merchant.id}`;
            const qrContainer = document.getElementById('merchantQrContainer');
            qrContainer.innerHTML = "";
            new QRCode(qrContainer, {
                text: allyQrUrl,
                width: 148,
                height: 148,
                colorDark: "#04244C",
                colorLight: "#ffffff"
            });

            const mBookings = state.bookings.filter(b => b.merchant === merchant.name);
            const bkContainer = document.getElementById('merchantRecentBookings');
            bkContainer.innerHTML = mBookings.length ? mBookings.map(b => `
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div class="flex justify-between font-extrabold text-navy-900">
                        <span>${b.code} • ${b.user}</span>
                        <span class="text-emerald-700">${formatCOP(b.total)}</span>
                    </div>
                    <p class="text-slate-600 mt-0.5">${b.service} (x${b.qty})</p>
                </div>
            `).join('') : `<p class="text-slate-400">Aún no hay reservas registradas en este local.</p>`;

            renderMerchantCharts(merchant);
        }

        function handleAddService(e) {
            e.preventDefault();
            const merchant = state.merchants.find(m => m.id === state.activeMerchantId);
            if (!merchant) return;
            const name = document.getElementById('newServiceName').value.trim();
            const price = parseInt(document.getElementById('newServicePrice').value, 10);
            if (!name || isNaN(price)) return;

            merchant.services.push({
                id: "s" + Date.now(),
                name,
                price,
                demand: 15
            });
            saveState();
            dbUpsertMerchant(merchant);
            document.getElementById('newServiceName').value = "";
            document.getElementById('newServicePrice').value = "";
            renderMerchantDashboard();
            renderPublicCatalog();
            showToast("Servicio publicado con precio fijo en el catálogo.");
        }

        function deleteMerchantService(serviceId) {
            const merchant = state.merchants.find(m => m.id === state.activeMerchantId);
            if (!merchant) return;
            merchant.services = merchant.services.filter(s => s.id !== serviceId);
            saveState();
            dbUpsertMerchant(merchant);
            renderMerchantDashboard();
            renderPublicCatalog();
            showToast("Ítem eliminado de tu carta.");
        }

        function renderMerchantCharts(merchant) {
            const ctx1 = document.getElementById('merchantDemandChart').getContext('2d');
            const ctx2 = document.getElementById('merchantReasonsChart').getContext('2d');

            if (demandChartInstance) demandChartInstance.destroy();
            if (reasonsChartInstance) reasonsChartInstance.destroy();

            demandChartInstance = new Chart(ctx1, {
                type: 'doughnut',
                data: {
                    labels: merchant.services.map(s => s.name.length > 22 ? s.name.slice(0, 22) + '...' : s.name),
                    datasets: [{
                        data: merchant.services.map(s => s.demand || 15),
                        backgroundColor: ['#04244C', '#00D8F6', '#FFB703', '#FF8500', '#10B981'],
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: 'bottom', labels: { font: { size: 11 } } } }
                }
            });

            reasonsChartInstance = new Chart(ctx2, {
                type: 'pie',
                data: {
                    labels: ['Precio Justo Visible', 'Atención y Servicio', 'Ubicación / Ambiente', 'Limpieza y Seguridad'],
                    datasets: [{
                        data: merchant.reasons || [45, 25, 18, 12],
                        backgroundColor: ['#00D8F6', '#04244C', '#FFB703', '#10B981'],
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: 'bottom', labels: { font: { size: 11 } } } }
                }
            });
        }

        function downloadMerchantQr() {
            const container = document.getElementById('merchantQrContainer');
            if (!container) return;
            const img = container.querySelector('img');
            const canvas = container.querySelector('canvas');
            const dataUrl = (img && img.src && img.src.startsWith('data:'))
                ? img.src
                : (canvas ? canvas.toDataURL("image/png") : null);
            if (!dataUrl) {
                showToast("Generando QR, intenta nuevamente en un segundo.");
                return;
            }
            const link = document.createElement('a');
            link.download = `QR-Cartagena-Viva-${state.activeMerchantId}.png`;
            link.href = dataUrl;
            link.click();
            showToast("Cartel QR oficial descargado.");
        }

        function openNewMerchantModal() {
            openModal('newMerchantModal');
        }

        function handleCreateMerchant(e) {
            e.preventDefault();
            const name = document.getElementById('nmName').value.trim();
            const category = document.getElementById('nmCategory').value;
            const barrio = document.getElementById('nmBarrio').value;
            const bio = document.getElementById('nmBio').value.trim();
            const firstService = document.getElementById('nmFirstService').value.trim();
            const firstPrice = parseInt(document.getElementById('nmFirstPrice').value, 10);

            const newId = "m" + Date.now();
            const createdMerchant = {
                id: newId,
                name,
                category,
                barrio,
                icon: category === 'Agencias de Turismo' ? 'fa-compass' : 'fa-utensils',
                rating: 5.0,
                reviews: 1,
                bio,
                services: [{ id: "s" + Date.now(), name: firstService, price: firstPrice, demand: 25 }],
                reasons: [50, 25, 15, 10]
            };
            state.merchants.unshift(createdMerchant);
            state.activeMerchantId = newId;
            saveState();
            dbUpsertMerchant(createdMerchant);
            closeModal('newMerchantModal');
            renderPublicCatalog();
            renderMerchantDashboard();
            showToast(`¡${name} registrado con éxito!`);
        }

        // =========================================================
        // TAB 3: CREATORS PANEL (PIN 2026) & PLACE DELETION
