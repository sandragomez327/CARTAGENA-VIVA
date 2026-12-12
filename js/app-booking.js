        // BOOKING FLOW (RAPPI-STYLE PROTECTED FARE)
        // =========================================================
        function openBookingModal(merchantId, serviceId) {
            const merchant = state.merchants.find(m => m.id === merchantId);
            if (!merchant) return;
            const service = merchant.services.find(s => s.id === serviceId) || merchant.services[0];
            if (!service) return;

            pendingBooking = { merchant, service };
            document.getElementById('bookingFormStep').classList.remove('hidden');
            document.getElementById('bookingVoucherStep').classList.add('hidden');
            document.getElementById('bkMerchantName').textContent = merchant.name + " • " + merchant.barrio;
            document.getElementById('bkServiceName').textContent = service.name;
            document.getElementById('bkUnitPrice').textContent = `${formatCOP(service.price)} (${formatUSD(service.price)})`;
            document.getElementById('bkQty').value = 1;
            updateBookingTotal();
            openModal('bookingModal');
        }

        function updateBookingTotal() {
            if (!pendingBooking) return;
            const qty = Math.max(1, parseInt(document.getElementById('bkQty').value || '1', 10));
            const total = pendingBooking.service.price * qty;
            document.getElementById('bkTotalCop').textContent = formatCOP(total);
            document.getElementById('bkTotalUsd').textContent = formatUSD(total);
        }

        function confirmBooking() {
            if (!pendingBooking) return;
            const qty = Math.max(1, parseInt(document.getElementById('bkQty').value || '1', 10));
            const userName = document.getElementById('bkUserName').value.trim() || "Visitante Cartagena";
            const total = pendingBooking.service.price * qty;
            const code = "CV-" + Math.floor(1000 + Math.random() * 9000);

            const newBooking = {
                code,
                merchant: pendingBooking.merchant.name,
                service: pendingBooking.service.name,
                qty,
                total,
                user: userName
            };
            state.bookings.unshift(newBooking);
            pendingBooking.service.demand = (pendingBooking.service.demand || 10) + qty;
            saveState();
            dbInsertBooking(newBooking);
            dbUpsertMerchant(pendingBooking.merchant);

            document.getElementById('bookingFormStep').classList.add('hidden');
            document.getElementById('bookingVoucherStep').classList.remove('hidden');
            document.getElementById('voucherCodeText').textContent = code;
            document.getElementById('voucherDetailsText').textContent = `${pendingBooking.merchant.name} • ${pendingBooking.service.name} (x${qty}) — ${formatCOP(total)}`;

            const qrBox = document.getElementById('voucherQrBox');
            qrBox.innerHTML = "";
            const voucherUrl = `${window.location.origin}/?voucher=${encodeURIComponent(code)}`;
            new QRCode(qrBox, {
                text: voucherUrl,
                width: 128,
                height: 128,
                colorDark: "#04244C",
                colorLight: "#ffffff"
            });

            renderPostPurchaseLocalOffer(code);
            showToast("Reserva confirmada con tarifa protegida: " + code);
        }

        function renderPostPurchaseLocalOffer(code) {
            const box = document.getElementById('postPurchaseLocalOffer');
            if (!box || typeof postPurchaseLocalOffers === 'undefined' || !postPurchaseLocalOffers.length) return;
            const offer = postPurchaseLocalOffers[Math.floor(Math.random() * postPurchaseLocalOffers.length)];
            const cappedDiscount = Math.min(15, Number(offer.discount) || 15);
            document.getElementById('postOfferBadge').textContent = `${cappedDiscount}% OFF`;
            document.getElementById('postOfferText').textContent = `Visita ${offer.place} (${offer.barrio}) y obtén ${cappedDiscount}% de descuento en ${offer.item}.`;
            document.getElementById('postOfferCode').textContent = `Código: LOCAL-${code}`;
            box.classList.remove('hidden');
        }

        function openVoucherVerification(code) {
            const booking = state.bookings.find(b => b.code && b.code.toUpperCase() === String(code).toUpperCase());
            if (!booking) {
                showToast("No se encontró el comprobante QR: " + code);
                return;
            }
            document.getElementById('bookingFormStep').classList.add('hidden');
            document.getElementById('bookingVoucherStep').classList.remove('hidden');
            document.getElementById('voucherCodeText').textContent = booking.code;
            document.getElementById('voucherDetailsText').textContent = `${booking.merchant} • ${booking.service} (x${booking.qty}) — ${formatCOP(booking.total)}`;

            const qrBox = document.getElementById('voucherQrBox');
            qrBox.innerHTML = "";
            new QRCode(qrBox, {
                text: `${window.location.origin}/?voucher=${encodeURIComponent(booking.code)}`,
                width: 128,
                height: 128,
                colorDark: "#04244C",
                colorLight: "#ffffff"
            });
            openModal('bookingModal');
            renderPostPurchaseLocalOffer(booking.code);
            showToast("Comprobante QR verificado: " + booking.code);
        }

        // =========================================================
        // QR AUDIT & PQRS MODAL
        // =========================================================
        function openAuditModal(targetName, barrio) {
            document.getElementById('auditTargetLabel').textContent = targetName;
            const barrioSelect = document.getElementById('auditBarrio');
            if ([...barrioSelect.options].some(o => o.value === barrio)) {
                barrioSelect.value = barrio;
            }
            document.getElementById('auditComment').value = "";
            openModal('auditModal');
        }

        function submitAuditForm(e) {
            e.preventDefault();
            const target = document.getElementById('auditTargetLabel').textContent;
            const barrio = document.getElementById('auditBarrio').value;
            const pqrsType = document.getElementById('auditPqrsType').value;
            const price = parseInt(document.getElementById('ratePrice').value, 10);
            const security = parseInt(document.getElementById('rateSecurity').value, 10);
            const clean = parseInt(document.getElementById('rateClean').value, 10);
            const structure = parseInt(document.getElementById('rateStructure').value, 10);
            const comment = document.getElementById('auditComment').value.trim() || "Calificación registrada vía código QR.";

            const newAudit = {
                target,
                barrio,
                pqrsType,
                price,
                security,
                clean,
                structure,
                comment,
                date: "Ahora mismo"
            };
            state.audits.unshift(newAudit);
            dbInsertAudit(newAudit);

            const m = state.merchants.find(item => item.name === target);
            if (m) {
                const avg = (price + security + clean + structure) / 4;
                m.rating = Math.round((((Number(m.rating) * Number(m.reviews)) + avg) / (Number(m.reviews) + 1)) * 100) / 100;
                m.reviews = Number(m.reviews) + 1;
                dbUpsertMerchant(m);
            }

            saveState();
            closeModal('auditModal');
            renderPublicCatalog();
            if (creatorsUnlocked) renderCreatorsDashboard();
            showToast("¡Gracias! Tu calificación QR y PQRS fueron registradas.");
        }

        function openPriceGuideModal() {
            openModal('priceGuideModal');
        }
