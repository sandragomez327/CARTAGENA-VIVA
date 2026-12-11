        // =========================================================
        // SINCRONIZACIÓN CRUD CON BASE DE DATOS SUPABASE
        // =========================================================
        async function syncFromSupabase() {
            if (!db) return;
            try {
                const [mRes, qRes, bRes, aRes] = await Promise.all([
                    db.from('merchants').select('*').order('created_at', { ascending: false }),
                    db.from('qr_locations').select('*').order('id', { ascending: true }),
                    db.from('bookings').select('*').order('created_at', { ascending: false }),
                    db.from('audits').select('*').order('created_at', { ascending: false })
                ]);

                if (mRes.error) console.error("Error leyendo merchants:", mRes.error);
                if (qRes.error) console.error("Error leyendo qr_locations:", qRes.error);
                if (bRes.error) console.error("Error leyendo bookings:", bRes.error);
                if (aRes.error) console.error("Error leyendo audits:", aRes.error);

                if (mRes.data && mRes.data.length === 0) {
                    await db.from('merchants').upsert(defaultMerchants, { onConflict: 'id' });
                    state.merchants = JSON.parse(JSON.stringify(defaultMerchants));
                } else if (mRes.data && mRes.data.length > 0) {
                    state.merchants = mRes.data.map(m => ({
                        ...m,
                        rating: Number(m.rating),
                        reviews: Number(m.reviews),
                        services: Array.isArray(m.services) ? m.services : [],
                        reasons: Array.isArray(m.reasons) ? m.reasons : [48, 28, 14, 10]
                    }));
                }

                if (qRes.data && qRes.data.length === 0) {
                    await db.from('qr_locations').upsert(cityQrLocations, { onConflict: 'id' });
                    state.qrLocations = JSON.parse(JSON.stringify(cityQrLocations));
                } else if (qRes.data && qRes.data.length > 0) {
                    state.qrLocations = qRes.data;
                }

                if (bRes.data && bRes.data.length > 0) {
                    state.bookings = bRes.data.map(b => ({
                        code: b.code,
                        merchant: b.merchant,
                        service: b.service,
                        qty: b.qty,
                        total: b.total,
                        user: b.user_name
                    }));
                }

                if (aRes.data && aRes.data.length > 0) {
                    state.audits = aRes.data.map(a => ({
                        target: a.target,
                        barrio: a.barrio,
                        pqrsType: a.pqrs_type,
                        price: a.price,
                        security: a.security,
                        clean: a.clean,
                        structure: a.structure,
                        comment: a.comment,
                        date: new Date(a.created_at).toLocaleDateString('es-CO')
                    }));
                }
                saveState();
            } catch (err) {
                console.error("Error sincronizando con Supabase:", err);
            }
        }

        async function dbUpsertMerchant(merchant) {
            if (!db) return;
            const payload = {
                id: merchant.id,
                name: merchant.name,
                category: merchant.category,
                barrio: merchant.barrio,
                icon: merchant.icon || 'fa-utensils',
                rating: Number(Number(merchant.rating || 5).toFixed(2)),
                reviews: Number(merchant.reviews || 1),
                bio: merchant.bio || '',
                services: merchant.services || [],
                reasons: merchant.reasons || [48, 28, 14, 10]
            };
            const { error } = await db.from('merchants').upsert(payload, { onConflict: 'id' });
            if (error) console.error("Error guardando merchant en Supabase:", error);
        }

        async function dbDeletePlace(type, id) {
            if (!db) return;
            const table = type === 'm' ? 'merchants' : 'qr_locations';
            const { error } = await db.from(table).delete().eq('id', id);
            if (error) console.error(`Error eliminando ${table} en Supabase:`, error);
        }

        async function dbInsertBooking(booking) {
            if (!db) return;
            const { error } = await db.from('bookings').insert({
                code: booking.code,
                merchant: booking.merchant,
                service: booking.service,
                qty: booking.qty,
                total: booking.total,
                user_name: booking.user
            });
            if (error) console.error("Error guardando booking en Supabase:", error);
        }

        async function dbInsertAudit(audit) {
            if (!db) return;
            const { error } = await db.from('audits').insert({
                target: audit.target,
                barrio: audit.barrio,
                pqrs_type: audit.pqrsType,
                price: audit.price,
                security: audit.security,
                clean: audit.clean,
                structure: audit.structure,
                comment: audit.comment
            });
            if (error) console.error("Error guardando audit en Supabase:", error);
        }
