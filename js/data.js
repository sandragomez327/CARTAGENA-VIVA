        // 9 Official Cartagena Places
        const defaultMerchants = [
            {
                id: "m1",
                name: "Los Carpinteros",
                category: "Gastrobares",
                barrio: "Getsemaní",
                icon: "fa-champagne-glasses",
                rating: 4.9,
                reviews: 164,
                bio: "Gastrobar icónico en Getsemaní con coctelería de autor, música caribeña y carta con precios fijos verificados.",
                services: [
                    { id: "s101", name: "Picada Caribeña + 2 Cervezas Frías", price: 48000, demand: 52 },
                    { id: "s102", name: "Cóctel Especial Los Carpinteros", price: 28000, demand: 38 },
                    { id: "s103", name: "Cazuela de Mariscos Tradicional", price: 45000, demand: 29 }
                ],
                reasons: [46, 28, 16, 10]
            },
            {
                id: "m2",
                name: "Y Q Mass Getsemaní",
                category: "Gastrobares",
                barrio: "Getsemaní",
                icon: "fa-fire-burner",
                rating: 4.8,
                reviews: 132,
                bio: "Sabor callejero gourmet, ambiente acogedor en Getsemaní y tarifas visibles sin sorpresas en la cuenta.",
                services: [
                    { id: "s201", name: "Combo Parrilla Mixta Getsemaní", price: 42000, demand: 47 },
                    { id: "s202", name: "Limonada de Coco + Entrada Típica", price: 22000, demand: 36 },
                    { id: "s203", name: "Tabla para Compartir (3 Personas)", price: 78000, demand: 25 }
                ],
                reasons: [48, 25, 17, 10]
            },
            {
                id: "m3",
                name: "Yo Amo Bazurto",
                category: "Agencias de Turismo",
                barrio: "Crespo y Bazurto",
                icon: "fa-compass",
                rating: 5.0,
                reviews: 198,
                bio: "Agencia cultural y gastronómica certificada con rutas seguras desde Crespo hasta el Mercado de Bazurto.",
                services: [
                    { id: "s301", name: "Tour Gastronómico y Cultural Yo Amo Bazurto (3h)", price: 85000, demand: 64 },
                    { id: "s302", name: "Ruta Champeta, Arte y Sabores Locales", price: 70000, demand: 41 },
                    { id: "s303", name: "Experiencia Privada Crespo – Bazurto", price: 120000, demand: 22 }
                ],
                reasons: [42, 34, 14, 10]
            },
            {
                id: "m4",
                name: "Tu Candela",
                category: "Gastrobares",
                barrio: "Centro Histórico",
                icon: "fa-music",
                rating: 4.8,
                reviews: 215,
                bio: "Música en vivo, rumba segura y coctelería en el Centro Histórico con carta digital de precios protegidos.",
                services: [
                    { id: "s401", name: "Cover + Cóctel de Bienvenida", price: 35000, demand: 58 },
                    { id: "s402", name: "Botella de Ron + Mezcladores (Mesa)", price: 145000, demand: 34 },
                    { id: "s403", name: "Jarra de Sangría Caribeña", price: 55000, demand: 29 }
                ],
                reasons: [44, 30, 16, 10]
            },
            {
                id: "m5",
                name: "Portal de los Dulces",
                category: "Gastrobares",
                barrio: "Centro Histórico",
                icon: "fa-cookie-bite",
                rating: 4.9,
                reviews: 240,
                bio: "Patrimonio dulce de Cartagena frente a la Torre del Reloj: cocadas, alegrías, caballitos y enyucados con precio oficial.",
                services: [
                    { id: "s501", name: "Caja Degustación 8 Dulces Típicos", price: 20000, demand: 75 },
                    { id: "s502", name: "Combo Cocada Tradicional + Agua de Panela", price: 12000, demand: 49 },
                    { id: "s503", name: "Caja Regalo Familiar (16 Unidades)", price: 36000, demand: 31 }
                ],
                reasons: [54, 24, 12, 10]
            },
            {
                id: "m6",
                name: "Dónde Ana",
                category: "Gastrobares",
                barrio: "Daniel Lemaitre",
                icon: "fa-bowl-food",
                rating: 4.9,
                reviews: 118,
                bio: "Cocina tradicional cartagenera en Daniel Lemaitre: sazón casera, porciones generosas y precios de barrio.",
                services: [
                    { id: "s601", name: "Almuerzo Típico Cartagenero Completo", price: 22000, demand: 61 },
                    { id: "s602", name: "Mojarra Frita con Arroz de Coco y Patacón", price: 32000, demand: 44 },
                    { id: "s603", name: "Sancocho Trifásico Especial", price: 24000, demand: 33 }
                ],
                reasons: [56, 22, 12, 10]
            },
            {
                id: "m7",
                name: "Arepas Station",
                category: "Gastrobares",
                barrio: "Torices",
                icon: "fa-burger",
                rating: 4.8,
                reviews: 109,
                bio: "Las mejores arepas rellenas y fritos típicos en Torices con higiene certificada y tarifas fijas.",
                services: [
                    { id: "s701", name: "Arepa Trifásica Especial + Jugo Natural", price: 18000, demand: 55 },
                    { id: "s702", name: "Arepa de Huevo Tradicional (2 Und)", price: 12000, demand: 48 },
                    { id: "s703", name: "Combo Familiar 4 Arepas Rellenas", price: 54000, demand: 27 }
                ],
                reasons: [52, 24, 14, 10]
            },
            {
                id: "m8",
                name: "Chorizos Robinson",
                category: "Gastrobares",
                barrio: "Paseo Bolívar",
                icon: "fa-hotdog",
                rating: 4.9,
                reviews: 147,
                bio: "Tradición gastronómica en Paseo Bolívar con chorizos artesanales al carbón, bollo limpio y suero costeño.",
                services: [
                    { id: "s801", name: "Combo 2 Chorizos Robinson + Bollo + Suero", price: 16000, demand: 68 },
                    { id: "s802", name: "Picada Robinson para 2 Personas", price: 32000, demand: 42 },
                    { id: "s803", name: "Chorizo Artesanal + Bebida Fría", price: 11000, demand: 39 }
                ],
                reasons: [55, 23, 12, 10]
            },
            {
                id: "m9",
                name: "Cócteles de Camarones — La Glorieta",
                category: "Gastrobares",
                barrio: "Centro Histórico",
                icon: "fa-shrimp",
                rating: 4.9,
                reviews: 183,
                bio: "Ceviches y cócteles de camarón frescos en La Glorieta del Centro con medidas exactas y precios oficiales a la vista.",
                services: [
                    { id: "s901", name: "Cóctel de Camarones Grande (16 oz) + Galletas", price: 25000, demand: 72 },
                    { id: "s902", name: "Ceviche Mixto Cartagenero (16 oz)", price: 28000, demand: 46 },
                    { id: "s903", name: "Cóctel Mediano (12 oz) + Limonada", price: 20000, demand: 38 }
                ],
                reasons: [50, 26, 14, 10]
            }
        ];

        const cityQrLocations = [
            { id: "QR-GET-01", place: "Los Carpinteros & Y Q Mass — Getsemaní", barrio: "Getsemaní" },
            { id: "QR-CEN-02", place: "Portal de los Dulces y La Glorieta — Centro", barrio: "Centro Histórico" },
            { id: "QR-BAZ-03", place: "Ruta Yo Amo Bazurto — Crespo y Bazurto", barrio: "Crespo y Bazurto" },
            { id: "QR-LEM-04", place: "Dónde Ana — Sector Daniel Lemaitre", barrio: "Daniel Lemaitre" },
            { id: "QR-TOR-05", place: "Arepas Station — Sector Torices", barrio: "Torices" },
            { id: "QR-BOL-06", place: "Chorizos Robinson — Paseo Bolívar", barrio: "Paseo Bolívar" }
        ];

        const defaultAudits = [
            { target: "Portal de los Dulces", barrio: "Centro Histórico", pqrsType: "Felicitación", price: 5, security: 5, clean: 5, structure: 5, comment: "Precios claros en cada vitrina y cocadas deliciosas frente a la Torre del Reloj.", date: "Hace 15 min" },
            { target: "Los Carpinteros", barrio: "Getsemaní", pqrsType: "Felicitación", price: 5, security: 5, clean: 4, structure: 5, comment: "Excelente ambiente en Getsemaní, respetaron exactamente el precio publicado en la app.", date: "Hace 45 min" },
            { target: "Yo Amo Bazurto", barrio: "Crespo y Bazurto", pqrsType: "Felicitación", price: 5, security: 5, clean: 5, structure: 5, comment: "Una experiencia cultural inolvidable y totalmente segura con guías locales.", date: "Hace 2 horas" },
            { target: "Cócteles de Camarones — La Glorieta", barrio: "Centro Histórico", pqrsType: "Felicitación", price: 5, security: 4, clean: 5, structure: 4, comment: "Camarones frescos, buena porción y precio justo sin cobros sorpresa.", date: "Ayer" }
        ];

        const localZoneDiscoveries = [
            { id: "lz1", name: "Arepas Station", barrio: "Torices", discount: 20, offer: "20% OFF en arepas rellenas y jugos naturales", merchantId: "m7" },
            { id: "lz2", name: "Muelle Sabores de Manga", barrio: "Manga", discount: 18, offer: "18% OFF en cazuela de mariscos y limonadas", merchantId: null },
            { id: "lz3", name: "Brisa Marbella Gastro", barrio: "Marbella", discount: 15, offer: "15% OFF en pescados fritos y bebidas frías", merchantId: null }
        ];

        const top7TouristRecommenders = [
            { rank: 1, name: "Los Carpinteros", barrio: "Getsemaní", recs: 148, targetZone: "Torices y Manga" },
            { rank: 2, name: "Tu Candela", barrio: "Centro Histórico", recs: 132, targetZone: "Manga y Marbella" },
            { rank: 3, name: "Yo Amo Bazurto", barrio: "Crespo y Bazurto", recs: 119, targetZone: "Torices y Paseo Bolívar" },
            { rank: 4, name: "Portal de los Dulces", barrio: "Centro Histórico", recs: 96, targetZone: "Manga" },
            { rank: 5, name: "Y Q Mass Gastrobar", barrio: "Getsemaní", recs: 84, targetZone: "Torices" },
            { rank: 6, name: "Cócteles de Camarones — La Glorieta", barrio: "Centro Histórico", recs: 73, targetZone: "Marbella" },
            { rank: 7, name: "Chorizos Robinson", barrio: "Paseo Bolívar", recs: 65, targetZone: "Torices y Manga" }
        ];

        const postPurchaseLocalOffers = [
            { place: "Arepas Station", barrio: "Torices", discount: 15, item: "comidas y bebidas tradicionales" },
            { place: "Muelle Sabores de Manga", barrio: "Manga", discount: 12, item: "platos típicos y bebidas" },
            { place: "Brisa Marbella Gastro", barrio: "Marbella", discount: 15, item: "comidas de mar y bebidas" }
        ];

        // Load or Initialize Persistent State
        let state = JSON.parse(localStorage.getItem('cartagenaVivaPlacesV3')) || {
            merchants: defaultMerchants,
            qrLocations: cityQrLocations,
            activeMerchantId: "m1",
            audits: defaultAudits,
            bookings: [
                { code: "CV-4821", merchant: "Los Carpinteros", service: "Picada Caribeña + 2 Cervezas Frías", qty: 2, total: 96000, user: "Daniela R." },
                { code: "CV-7390", merchant: "Yo Amo Bazurto", service: "Tour Gastronómico y Cultural Yo Amo Bazurto (3h)", qty: 2, total: 170000, user: "Mark T." },
                { code: "CV-9154", merchant: "Cócteles de Camarones — La Glorieta", service: "Cóctel de Camarones Grande (16 oz) + Galletas", qty: 3, total: 75000, user: "Camille B." }
            ]
        };

        if (!state.qrLocations) {
            state.qrLocations = cityQrLocations;
        }

        function saveState() {
            localStorage.setItem('cartagenaVivaPlacesV3', JSON.stringify(state));
        }
