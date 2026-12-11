        const USD_RATE = 4000;
        let currentLang = "es";
        let selectedCategory = "all";
        let selectedBarrio = "all";
        let searchQuery = "";
        let creatorsUnlocked = false;
        let pendingBooking = null;
        let confirmDeleteKey = null;

        let demandChartInstance = null;
        let reasonsChartInstance = null;
        let cityDimChartInstance = null;
        let cityPqrsChartInstance = null;

        // Multi-language Dictionary (Full UI Coverage)
        const translations = {
            es: {
                navSubtitle: "Plataforma Intermediaria • Precios Justos",
                btnRefPrices: "Precios de Referencia",
                tabTurista: "Explorar Cartagena",
                tabAliado: "Perfil Aliado (Agencia / Gastrobar)",
                tabCreadores: "Panel Creadores",
                heroMotto: "\"Lo que no se mide no se mejora\" • Intermediación Transparente",
                heroTitle: "Disfruta Cartagena con precios fijos y lugares verificados",
                heroDesc: "Compara planes en Agencias de Turismo y Gastrobares, reserva directo con tarifa protegida tipo Rappi y califica cada lugar escaneando su código QR.",
                searchPlaceholder: "Buscar Los Carpinteros, Yo Amo Bazurto, Tu Candela, arepas, cócteles...",
                btnHeroQr: "Calificar QR / PQRS",
                lblNiches: "Nichos:",
                lblCatAll: "Todos",
                lblCatAgencies: "Agencias de Turismo",
                lblCatGastro: "Gastrobares",
                optAllBarrios: "Todos los barrios",
                adBadge: "Aliado Destacado",
                adText: "Ruta Cultural Yo Amo Bazurto: Conoce la esencia gastronómica de Cartagena con guías locales certificados y precio fijo garantizado.",
                adBtn: "Reservar con Tarifa Fija",
                verifiedBadge: "Precio Verificado",
                votesLabel: "votos",
                menuHeader: "Carta / Planes con Precio Fijo",
                orderBtn: "Pedir",
                rateBtn: "Calificar",
                bookNowBtn: "Reservar Ahora",
                noResultsText: "No encontramos lugares con ese filtro. Prueba buscando otro sector o categoría.",
                qrSectionTag: "Medición Territorial en Tiempo Real",
                qrSectionTitle: "Puntos QR Ciudadanos y Buzón PQRS",
                qrSectionDesc: "Simula el escaneo de cualquiera de nuestros puntos QR instalados en Cartagena para auditar Transparencia de Precio, Seguridad, Limpieza y Estado Estructural.",
                qrSectionMotto: "Lo que no se mide no se mejora",
                qrPointLabel: "Punto QR Oficial",
                qrScanBtn: "Simular Escaneo QR y Calificar",
                allyPrivateBadge: "Espacio Privado del Aliado",
                allyMainTitle: "Panel de Gestión y Analítica Propia",
                allyMainDesc: "Administra tus precios fijos en COP, descarga tu cartel QR oficial y visualiza únicamente las métricas de tu negocio.",
                btnRegisterAlly: "Registrar Aliado",
                allyPublishTitle: "Publicar Plan, Plato o Cóctel con Precio Fijo",
                allyInstantBadge: "Visible al instante",
                lblNewServiceName: "Nombre del Plan / Producto *",
                lblNewServicePrice: "Precio Fijo (COP) *",
                btnAddService: "+ Añadir",
                allyAnalyticsTag: "Analítica Exclusiva de tu Negocio",
                allyAnalyticsTitle: "¿Qué piden tus clientes y por qué te eligen?",
                allyOnlyYouBadge: "Solo visible para ti",
                chartDemandTitle: "Servicios / Productos Más Reservados",
                chartReasonsTitle: "Motivos por los que te Eligen",
                qrPlacardBadge: "Cartel QR Oficial",
                qrPlacardDesc: "Coloca este código QR en tus mesas, barra o punto de atención para que el visitante verifique tus precios y califique su experiencia.",
                btnDownloadQr: "Descargar Cartel QR (PNG)",
                allyRecentBookingsTitle: "Últimas Reservas en tu Local",
                creatorsLockTitle: "Panel Exclusivo Equipo Creador",
                creatorsLockDesc: "Acceso restringido para monitorear satisfacción global por barrios, auditorías QR, PQRS, comisiones de intermediación y gestión de lugares activos.",
                btnUnlockCreators: "Desbloquear Panel Creadores",
                footerBrand: "Cartagena Viva © 2026 — Turismo Justo, Seguro y Transparente",
                footerSub: "Intermediación digital verificada para Agencias de Turismo y Gastrobares en Cartagena de Indias.",
                footerLawTitle: "Protección de Datos — Ley 1581 de 2012 (Habeas Data)",
                footerLawDesc: "Tus datos de reserva y encuestas QR son tratados bajo confidencialidad para mejorar la calidad turística de Cartagena.",
                modalBookingTitle: "Reserva con Tarifa Protegida",
                lblBkQty: "Cantidad / Personas",
                lblBkUser: "Tu Nombre *",
                lblBkTotal: "Total Fijo Garantizado",
                btnConfirmBooking: "Confirmar y Generar Comprobante QR",
                voucherBadge: "Tarifa Oficial Bloqueada",
                voucherTitle: "Comprobante Digital de Reserva",
                voucherHelpText: "Presenta este código al llegar al comercio o agencia para respetar el precio exacto sin sobrecostos.",
                btnVoucherDone: "Listo",
                modalAuditTag: "Auditoría QR Ciudadana",
                lblAuditBarrio: "Barrio / Sector",
                lblAuditPqrs: "Tipo de Reporte PQRS",
                dim1Label: "1. Transparencia de Precio",
                dim2Label: "2. Seguridad en la Zona",
                dim3Label: "3. Limpieza y Aseo",
                dim4Label: "4. Estado Estructural",
                lblAuditComment: "Comentario o Detalle PQRS",
                btnSubmitAudit: "Enviar Calificación QR",
                modalPriceTitle: "Tarifas Oficiales de Referencia",
                modalPriceDesc: "Consulta los rangos justos vigentes en Cartagena para evitar cobros excesivos (TRM ref: $4.000 COP / USD):",
                refItem1: "Cóctel de camarones (12–16 oz)",
                refItem2: "Caja surtida dulces típicos (Portal)",
                refItem3: "Almuerzo típico / Pescado frito",
                refItem4: "Cóctel clásico en gastrobar",
                refItem5: "Tour gastronómico / cultural guiado",
                btnPriceGotIt: "Entendido"
            }
        };
