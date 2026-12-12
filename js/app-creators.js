        // =========================================================
        function unlockCreatorsPanel(e) {
            e.preventDefault();
            const pin = document.getElementById('creatorsPinInput').value.trim();
            if (pin === "2026") {
                creatorsUnlocked = true;
                document.getElementById('creatorsLockScreen').classList.add('hidden');
                document.getElementById('creatorsDashboard').classList.remove('hidden');
                renderCreatorsDashboard();
                showToast("Panel Creadores desbloqueado.");
            } else {
                showToast("PIN incorrecto. Usa 2026 para acceder.");
            }
        }

        function renderCreatorsDashboard() {
            const totalBookings = state.bookings.length;
            const grossVolume = state.bookings.reduce((acc, b) => acc + b.total, 0);
            const commission = Math.round(grossVolume * 0.10);

            document.getElementById('kpiBookingsCount').textContent = totalBookings;
            document.getElementById('kpiGrossVolume').textContent = "$" + grossVolume.toLocaleString("es-CO");
            document.getElementById('kpiCommissionEst').textContent = `Comisión est. (10%): $${commission.toLocaleString("es-CO")}`;
            document.getElementById('kpiAuditsCount').textContent = state.audits.length;
            document.getElementById('kpiMerchantsCount').textContent = state.merchants.length;

            // Global 4D Averages
            const count = state.audits.length || 1;
            const avgPrice = (state.audits.reduce((a, b) => a + b.price, 0) / count).toFixed(2);
            const avgSec = (state.audits.reduce((a, b) => a + b.security, 0) / count).toFixed(2);
            const avgClean = (state.audits.reduce((a, b) => a + b.clean, 0) / count).toFixed(2);
            const avgStruct = (state.audits.reduce((a, b) => a + b.structure, 0) / count).toFixed(2);

            const ctxDim = document.getElementById('cityDimensionsChart').getContext('2d');
            if (cityDimChartInstance) cityDimChartInstance.destroy();
            cityDimChartInstance = new Chart(ctxDim, {
                type: 'pie',
                data: {
                    labels: [
                        `Transparencia Precio (${avgPrice}/5)`,
                        `Seguridad Zona (${avgSec}/5)`,
                        `Limpieza y Aseo (${avgClean}/5)`,
                        `Estado Estructural (${avgStruct}/5)`
                    ],
                    datasets: [{
                        data: [avgPrice, avgSec, avgClean, avgStruct],
                        backgroundColor: ['#00D8F6', '#04244C', '#10B981', '#FFB703'],
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: 'bottom', labels: { font: { size: 11 } } } }
                }
            });

            // PQRS Breakdown
            const pqrsCounts = { "Felicitación": 0, "Sugerencia": 0, "Queja por sobrecosto": 0, "Alerta Seguridad/Aseo": 0 };
            state.audits.forEach(a => {
                pqrsCounts[a.pqrsType] = (pqrsCounts[a.pqrsType] || 0) + 1;
            });

            const ctxPqrs = document.getElementById('cityPqrsChart').getContext('2d');
            if (cityPqrsChartInstance) cityPqrsChartInstance.destroy();
            cityPqrsChartInstance = new Chart(ctxPqrs, {
                type: 'doughnut',
                data: {
                    labels: Object.keys(pqrsCounts),
                    datasets: [{
                        data: Object.values(pqrsCounts),
                        backgroundColor: ['#10B981', '#00D8F6', '#FF8500', '#EF4444'],
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: 'bottom', labels: { font: { size: 11 } } } }
                }
            });

            // Neighborhood Diagnostics
            const barrios = ['Centro Histórico', 'Getsemaní', 'Crespo y Bazurto', 'Daniel Lemaitre', 'Torices', 'Paseo Bolívar'];
            document.getElementById('neighborhoodDiagnosticsList').innerHTML = barrios.map(b => {
                const items = state.audits.filter(a => a.barrio === b);
                const score = items.length
                    ? (items.reduce((acc, it) => acc + (it.price + it.security + it.clean + it.structure) / 4, 0) / items.length).toFixed(1)
                    : "4.8";
                return `
                    <div class="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                        <div>
                            <span class="font-extrabold text-navy-900">${b}</span>
                            <span class="text-slate-500 ml-2">(${items.length} auditorías QR)</span>
                        </div>
                        <span class="font-extrabold text-caribe-700 bg-caribe-50 px-2.5 py-1 rounded-lg border border-caribe-200">⭐ ${score} / 5.0</span>
                    </div>
                `;
            }).join('');

            // Recent Audits Feed
            document.getElementById('recentAuditsFeed').innerHTML = state.audits.map(a => `
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-1">
                    <div class="flex items-center justify-between">
                        <span class="font-extrabold text-navy-900">${a.target}</span>
                        <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-navy-900 text-caribe-400">${a.pqrsType}</span>
                    </div>
                    <p class="text-slate-500 font-semibold">${a.barrio} • Precio:${a.price}⭐ Seg:${a.security}⭐ Aseo:${a.clean}⭐ Est:${a.structure}⭐</p>
                    <p class="text-slate-700">"${a.comment}"</p>
                </div>
            `).join('');

            renderPlacesManagement();
        }

        function renderPlacesManagement() {
            const mList = document.getElementById('manageMerchantsList');
            mList.innerHTML = state.merchants.length ? state.merchants.map(m => {
                const key = `m-${m.id}`;
                const isConfirming = confirmDeleteKey === key;
                return `
                    <div class="p-3 flex items-center justify-between gap-2 text-xs bg-white">
                        <div>
                            <p class="font-extrabold text-navy-900">${m.name}</p>
                            <p class="text-slate-500">${m.barrio} • ${m.category}</p>
                        </div>
                        ${isConfirming ? `
                            <div class="flex items-center gap-1.5">
                                <button onclick="executeDeletePlace('m', '${m.id}')" class="bg-rose-600 text-white font-bold px-2.5 py-1 rounded-lg">Confirmar</button>
                                <button onclick="cancelDeletePlace()" class="bg-slate-200 text-slate-700 font-bold px-2 py-1 rounded-lg">Cancelar</button>
                            </div>
                        ` : `
                            <button onclick="requestDeletePlace('${key}')" class="text-rose-600 hover:bg-rose-50 font-bold px-3 py-1.5 rounded-lg transition">
                                <i class="fa-solid fa-trash-can mr-1"></i>Eliminar
                            </button>
                        `}
                    </div>
                `;
            }).join('') : `<p class="p-3 text-xs text-slate-400">No hay lugares activos.</p>`;

            const qList = document.getElementById('manageQrList');
            qList.innerHTML = state.qrLocations.length ? state.qrLocations.map(q => {
                const key = `q-${q.id}`;
                const isConfirming = confirmDeleteKey === key;
                return `
                    <div class="p-3 flex items-center justify-between gap-2 text-xs bg-white">
                        <div>
                            <p class="font-extrabold text-navy-900">${q.place}</p>
                            <p class="text-slate-500">${q.id} • ${q.barrio}</p>
                        </div>
                        ${isConfirming ? `
                            <div class="flex items-center gap-1.5">
                                <button onclick="executeDeletePlace('q', '${q.id}')" class="bg-rose-600 text-white font-bold px-2.5 py-1 rounded-lg">Confirmar</button>
                                <button onclick="cancelDeletePlace()" class="bg-slate-200 text-slate-700 font-bold px-2 py-1 rounded-lg">Cancelar</button>
                            </div>
                        ` : `
                            <button onclick="requestDeletePlace('${key}')" class="text-rose-600 hover:bg-rose-50 font-bold px-3 py-1.5 rounded-lg transition">
                                <i class="fa-solid fa-trash-can mr-1"></i>Eliminar
                            </button>
                        `}
                    </div>
                `;
            }).join('') : `<p class="p-3 text-xs text-slate-400">No hay puntos QR activos.</p>`;
        }

        function requestDeletePlace(key) {
            confirmDeleteKey = key;
            renderPlacesManagement();
        }

        function cancelDeletePlace() {
            confirmDeleteKey = null;
            renderPlacesManagement();
        }

        function executeDeletePlace(type, id) {
            if (type === 'm') {
                state.merchants = state.merchants.filter(m => m.id !== id);
            } else {
                state.qrLocations = state.qrLocations.filter(q => q.id !== id);
            }
            confirmDeleteKey = null;
            saveState();
            dbDeletePlace(type, id);
            renderPublicCatalog();
            renderQrCheckpoints();
            renderCreatorsDashboard();
            showToast("Lugar eliminado correctamente.");
        }

        async function resetDefaultPlaces() {
            state.merchants = JSON.parse(JSON.stringify(defaultMerchants));
            state.qrLocations = JSON.parse(JSON.stringify(cityQrLocations));
            state.activeMerchantId = "m1";
            confirmDeleteKey = null;
            saveState();
            if (db) {
                await Promise.all([
                    db.from('merchants').upsert(defaultMerchants, { onConflict: 'id' }),
                    db.from('qr_locations').upsert(cityQrLocations, { onConflict: 'id' })
                ]);
            }
            renderPublicCatalog();
            renderQrCheckpoints();
            renderCreatorsDashboard();
            showToast("Lugares iniciales restaurados.");
        }

        function handleQrDeepLink() {
            const params = new URLSearchParams(window.location.search);
            const path = window.location.pathname || '';

            let qrId = params.get('qr');
            let aliadoId = params.get('aliado');
            let voucherCode = params.get('voucher');

            if (!aliadoId && path.startsWith('/aliado/')) {
                aliadoId = decodeURIComponent(path.replace('/aliado/', '').split('/')[0]);
            }
            if (!voucherCode && path.startsWith('/voucher/')) {
                voucherCode = decodeURIComponent(path.replace('/voucher/', '').split('/')[0]);
            }
            if (!qrId && path.startsWith('/qr/')) {
                qrId = decodeURIComponent(path.replace('/qr/', '').split('/')[0]);
            }

            if (voucherCode) {
                openVoucherVerification(voucherCode);
                return;
            }
            if (qrId) {
                const point = state.qrLocations.find(q => q.id === qrId);
                if (point) {
                    openAuditModal(point.place, point.barrio);
                    showToast(`Punto QR escaneado: ${point.place}`);
                }
                return;
            }
            if (aliadoId) {
                const m = state.merchants.find(item => item.id === aliadoId);
                if (m) {
                    searchQuery = m.name.toLowerCase();
                    const searchInput = document.getElementById('searchInput');
                    if (searchInput) searchInput.value = m.name;
                    renderPublicCatalog();
                    openAuditModal(m.name, m.barrio);
                    showToast(`Aliado verificado vía QR: ${m.name}`);
                }
            }
        }

        // Initialize App on Load
        window.onload = async function () {
            renderPublicCatalog();
            renderQrCheckpoints();
            renderLocalZoneDiscoveries();
            renderTop7Recommenders();
            await syncFromSupabase();
            renderPublicCatalog();
            renderQrCheckpoints();
            renderLocalZoneDiscoveries();
            renderTop7Recommenders();
            handleQrDeepLink();
        };
