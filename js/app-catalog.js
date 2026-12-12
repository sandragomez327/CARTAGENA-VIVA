        // =========================================================
        function filterCategory(cat) {
            selectedCategory = cat;
            document.querySelectorAll('.cat-pill').forEach(btn => {
                btn.classList.remove('bg-navy-900', 'text-white');
                btn.classList.add('bg-slate-100', 'text-navy-900');
            });
            const activePill = document.getElementById('cat-' + cat);
            if (activePill) {
                activePill.classList.remove('bg-slate-100', 'text-navy-900');
                activePill.classList.add('bg-navy-900', 'text-white');
            }
            renderPublicCatalog();
        }

        function handleBarrioChange(val) {
            selectedBarrio = val;
            renderPublicCatalog();
        }

        function handleSearch(val) {
            searchQuery = val.toLowerCase().trim();
            renderPublicCatalog();
        }

        function renderPublicCatalog() {
            const t = translations[currentLang] || translations.es;
            const grid = document.getElementById('catalogGrid');
            document.getElementById('countAll').textContent = state.merchants.length;

            const filtered = state.merchants.filter(m => {
                const matchCat = selectedCategory === 'all' || m.category === selectedCategory;
                const matchBarrio = selectedBarrio === 'all' || m.barrio === selectedBarrio;
                const matchText = !searchQuery ||
                    m.name.toLowerCase().includes(searchQuery) ||
                    m.barrio.toLowerCase().includes(searchQuery) ||
                    m.bio.toLowerCase().includes(searchQuery) ||
                    m.services.some(s => s.name.toLowerCase().includes(searchQuery));
                return matchCat && matchBarrio && matchText;
            });

            if (filtered.length === 0) {
                grid.innerHTML = `<div class="col-span-full bg-white p-8 rounded-2xl text-center border border-slate-200 text-slate-500 text-sm font-semibold">${t.noResultsText}</div>`;
                return;
            }

            grid.innerHTML = filtered.map(m => {
                const isAgency = m.category === 'Agencias de Turismo';
                const catDisplay = isAgency ? t.lblCatAgencies : t.lblCatGastro;
                const badgeStyle = isAgency ? 'bg-caribe-50 text-caribe-700 border-caribe-200' : 'bg-amber-50 text-amber-800 border-amber-200';
                const firstServiceId = m.services[0] ? m.services[0].id : '';

                const servicesHtml = m.services.map(s => `
                    <div class="flex items-center justify-between gap-2 py-2 border-b border-slate-100 last:border-none">
                        <div class="min-w-0">
                            <p class="text-xs font-bold text-navy-900 truncate">${s.name}</p>
                            <p class="text-[11px] font-extrabold text-caribe-700">${formatCOP(s.price)} <span class="text-slate-400 font-medium">(${formatUSD(s.price)})</span></p>
                        </div>
                        <button onclick="openBookingModal('${m.id}', '${s.id}')" class="bg-navy-900 hover:bg-navy-800 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg shrink-0 transition">
                            ${t.orderBtn}
                        </button>
                    </div>
                `).join('');

                return `
                    <div class="bg-white rounded-3xl shadow-sm hover:shadow-md border border-slate-200 p-5 flex flex-col justify-between transition">
                        <div class="space-y-3">
                            <div class="flex items-start justify-between gap-2">
                                <span class="inline-flex items-center gap-1.5 text-[11px] font-extrabold px-2.5 py-1 rounded-lg border ${badgeStyle}">
                                    <i class="fa-solid ${m.icon}"></i> ${catDisplay}
                                </span>
                                <span class="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[11px] font-extrabold px-2.5 py-1 rounded-lg border border-emerald-200">
                                    <i class="fa-solid fa-circle-check"></i> ${t.verifiedBadge}
                                </span>
                            </div>

                            <div>
                                <h3 class="text-lg font-extrabold text-navy-900 leading-snug">${m.name}</h3>
                                <div class="flex items-center gap-3 text-xs text-slate-500 font-semibold mt-1">
                                    <span><i class="fa-solid fa-location-dot text-caribe-600 mr-1"></i>${m.barrio}</span>
                                    <span class="text-solar-600 font-extrabold"><i class="fa-solid fa-star mr-0.5"></i>${Number(m.rating).toFixed(1)} (${m.reviews} ${t.votesLabel})</span>
                                </div>
                            </div>

                            <p class="text-xs text-slate-600 leading-relaxed">${m.bio}</p>

                            <div class="bg-slate-50 rounded-2xl p-3 border border-slate-200/70">
                                <span class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">${t.menuHeader}</span>
                                ${servicesHtml}
                            </div>
                        </div>

                        <div class="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                            <button onclick="openAuditModal('${m.name.replace(/'/g, "\\'")}', '${m.barrio}')" class="flex-1 bg-slate-100 hover:bg-slate-200 text-navy-900 text-xs font-bold py-2.5 rounded-xl transition flex items-center justify-center gap-1.5">
                                <i class="fa-solid fa-qrcode text-caribe-600"></i> ${t.rateBtn}
                            </button>
                            ${firstServiceId ? `
                            <button onclick="openBookingModal('${m.id}', '${firstServiceId}')" class="flex-1 bg-caribe-500 hover:bg-caribe-400 text-navy-950 text-xs font-extrabold py-2.5 rounded-xl shadow-sm transition">
                                ${t.bookNowBtn}
                            </button>` : ''}
                        </div>
                    </div>
                `;
            }).join('');
        }

        function renderQrCheckpoints() {
            const t = translations[currentLang] || translations.es;
            const container = document.getElementById('qrCheckpointsGrid');
            if (!state.qrLocations.length) {
                container.innerHTML = `<p class="col-span-full text-xs text-slate-500">No hay puntos QR configurados.</p>`;
                return;
            }
            container.innerHTML = state.qrLocations.map((q, idx) => `
                <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between gap-3">
                    <div class="flex items-start gap-3">
                        <div id="qrPointCanvas-${idx}" class="w-20 h-20 p-1 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0"></div>
                        <div class="min-w-0">
                            <span class="text-[10px] font-mono font-extrabold text-caribe-700">${q.id} • ${t.qrPointLabel}</span>
                            <h4 class="text-sm font-extrabold text-navy-900">${q.place}</h4>
                            <p class="text-xs text-slate-500 font-semibold">${q.barrio}</p>
                        </div>
                    </div>
                    <button onclick="openAuditModal('${q.place.replace(/'/g, "\\'")}', '${q.barrio}')" class="w-full bg-white hover:bg-navy-900 hover:text-white text-navy-900 border border-slate-300 text-xs font-extrabold py-2 rounded-xl transition">
                        ${t.qrScanBtn}
                    </button>
                </div>
            `).join('');

            if (typeof QRCode !== 'undefined') {
                state.qrLocations.forEach((q, idx) => {
                    const el = document.getElementById(`qrPointCanvas-${idx}`);
                    if (!el) return;
                    el.innerHTML = "";
                    new QRCode(el, {
                        text: `${window.location.origin}/?qr=${encodeURIComponent(q.id)}`,
                        width: 70,
                        height: 70,
                        colorDark: "#04244C",
                        colorLight: "#ffffff",
                        correctLevel: QRCode.CorrectLevel.M
                    });
                });
            }
        }

        function renderLocalZoneDiscoveries() {
            const container = document.getElementById('localZonesGrid');
            if (!container || typeof localZoneDiscoveries === 'undefined') return;
            container.innerHTML = localZoneDiscoveries.map(z => {
                const maxDiscount = Math.min(20, Number(z.discount) || 15);
                const actionBtn = z.merchantId
                    ? `<button onclick="openBookingModal('${z.merchantId}', '')" class="text-xs font-extrabold text-caribe-700 hover:underline">Reservar con beneficio →</button>`
                    : `<button onclick="openAuditModal('${z.name.replace(/'/g, "\\'")}', '${z.barrio}')" class="text-xs font-extrabold text-caribe-700 hover:underline">Ver / Calificar QR →</button>`;
                return `
                    <div class="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between gap-2 shadow-sm">
                        <div class="flex items-start justify-between gap-2">
                            <div>
                                <span class="text-[10px] font-extrabold uppercase text-caribe-700 tracking-wider"><i class="fa-solid fa-location-dot mr-1"></i>${z.barrio}</span>
                                <h3 class="text-sm font-extrabold text-navy-900">${z.name}</h3>
                            </div>
                            <span class="bg-emerald-100 text-emerald-800 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full shrink-0">-${maxDiscount}%</span>
                        </div>
                        <p class="text-xs text-slate-600">${z.offer}</p>
                        <div class="pt-1">${actionBtn}</div>
                    </div>
                `;
            }).join('');
        }

        let top7Expanded = false;
        function renderTop7Recommenders() {
            const top3El = document.getElementById('top7RecommendersGrid');
            const moreEl = document.getElementById('top7MoreGrid');
            if (!top3El || !moreEl || typeof top7TouristRecommenders === 'undefined') return;

            const cardHtml = (item, isTop3) => `
                <div class="${isTop3 ? 'bg-slate-50 border-slate-200' : 'bg-white border-slate-200/80'} border rounded-2xl p-4 flex items-start justify-between gap-3">
                    <div class="space-y-1">
                        <div class="flex items-center gap-2">
                            <span class="w-6 h-6 rounded-lg ${isTop3 ? 'bg-navy-900 text-solar-400' : 'bg-slate-200 text-navy-900'} text-xs font-extrabold flex items-center justify-center shrink-0">#${item.rank}</span>
                            <h3 class="text-sm font-extrabold text-navy-900 leading-tight">${item.name}</h3>
                        </div>
                        <p class="text-[11px] text-slate-500 font-semibold">${item.barrio} → recomienda <strong>${item.targetZone}</strong></p>
                    </div>
                    <span class="text-[11px] font-extrabold text-caribe-700 bg-caribe-50 px-2 py-1 rounded-lg border border-caribe-200 shrink-0">${item.recs} rec.</span>
                </div>
            `;

            top3El.innerHTML = top7TouristRecommenders.slice(0, 3).map(i => cardHtml(i, true)).join('');
            moreEl.innerHTML = top7TouristRecommenders.slice(3, 7).map(i => cardHtml(i, false)).join('');
        }

        function toggleTop7More() {
            top7Expanded = !top7Expanded;
            const moreEl = document.getElementById('top7MoreGrid');
            const btn = document.getElementById('btnToggleTop7');
            if (moreEl) moreEl.classList.toggle('hidden', !top7Expanded);
            if (btn) btn.textContent = top7Expanded ? 'Ver menos' : 'Ver más (4)';
        }

        // =========================================================
