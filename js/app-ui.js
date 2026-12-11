
        function formatCOP(num) {
            return "$" + Number(num).toLocaleString("es-CO") + " COP";
        }

        function formatUSD(num) {
            return "~$" + (Number(num) / USD_RATE).toFixed(2) + " USD";
        }

        function showToast(msg) {
            const box = document.getElementById('toastBox');
            document.getElementById('toastMessage').textContent = msg;
            box.classList.remove('hidden');
            setTimeout(() => box.classList.add('hidden'), 3400);
        }

        function closeModal(id) {
            const el = document.getElementById(id);
            el.classList.add('hidden');
            el.classList.remove('flex');
        }

        function openModal(id) {
            const el = document.getElementById(id);
            el.classList.remove('hidden');
            el.classList.add('flex');
        }

        // Tab Navigation
        function switchTab(tabName) {
            document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('bg-caribe-500', 'text-navy-950', 'shadow');
                btn.classList.add('bg-navy-800', 'text-slate-200');
            });

            document.getElementById('tab-' + tabName).classList.add('active');
            const activeBtn = document.getElementById('tabBtn-' + tabName);
            activeBtn.classList.remove('bg-navy-800', 'text-slate-200');
            activeBtn.classList.add('bg-caribe-500', 'text-navy-950', 'shadow');

            if (tabName === 'aliado') renderMerchantDashboard();
            if (tabName === 'creadores' && creatorsUnlocked) renderCreatorsDashboard();
        }

        // Full UI Language Switcher
        function changeLanguage(lang) {
            currentLang = lang;
            const t = translations[lang] || translations.es;

            const setText = (id, val) => {
                const el = document.getElementById(id);
                if (el && val) el.textContent = val;
            };

            setText('navSubtitle', t.navSubtitle);
            setText('btnRefPrices', t.btnRefPrices);
            setText('tabLabelTurista', t.tabTurista);
            setText('tabLabelAliado', t.tabAliado);
            setText('tabLabelCreadores', t.tabCreadores);
            setText('heroMotto', t.heroMotto);
            setText('heroTitle', t.heroTitle);
            setText('heroDesc', t.heroDesc);
            document.getElementById('searchInput').placeholder = t.searchPlaceholder;
            setText('btnHeroQr', t.btnHeroQr);
            setText('lblNiches', t.lblNiches);
            setText('lblCatAll', t.lblCatAll);
            setText('lblCatAgencies', t.lblCatAgencies);
            setText('lblCatGastro', t.lblCatGastro);
            setText('optAllBarrios', t.optAllBarrios);
            setText('adBadge', t.adBadge);
            setText('adText', t.adText);
            setText('adBtn', t.adBtn);
            setText('qrSectionTag', t.qrSectionTag);
            setText('qrSectionTitle', t.qrSectionTitle);
            setText('qrSectionDesc', t.qrSectionDesc);
            setText('qrSectionMotto', t.qrSectionMotto);
            setText('allyPrivateBadge', t.allyPrivateBadge);
            setText('allyMainTitle', t.allyMainTitle);
            setText('allyMainDesc', t.allyMainDesc);
            setText('btnRegisterAlly', t.btnRegisterAlly);
            setText('allyPublishTitle', t.allyPublishTitle);
            setText('allyInstantBadge', t.allyInstantBadge);
            setText('lblNewServiceName', t.lblNewServiceName);
            setText('lblNewServicePrice', t.lblNewServicePrice);
            setText('btnAddService', t.btnAddService);
            setText('allyAnalyticsTag', t.allyAnalyticsTag);
            setText('allyAnalyticsTitle', t.allyAnalyticsTitle);
            setText('allyOnlyYouBadge', t.allyOnlyYouBadge);
            setText('chartDemandTitle', t.chartDemandTitle);
            setText('chartReasonsTitle', t.chartReasonsTitle);
            setText('qrPlacardBadge', t.qrPlacardBadge);
            setText('qrPlacardDesc', t.qrPlacardDesc);
            setText('btnDownloadQr', t.btnDownloadQr);
            setText('allyRecentBookingsTitle', t.allyRecentBookingsTitle);
            setText('creatorsLockTitle', t.creatorsLockTitle);
            setText('creatorsLockDesc', t.creatorsLockDesc);
            setText('btnUnlockCreators', t.btnUnlockCreators);
            setText('footerBrand', t.footerBrand);
            setText('footerSub', t.footerSub);
            setText('footerLawTitle', t.footerLawTitle);
            setText('footerLawDesc', t.footerLawDesc);
            setText('modalBookingTitle', t.modalBookingTitle);
            setText('lblBkQty', t.lblBkQty);
            setText('lblBkUser', t.lblBkUser);
            setText('lblBkTotal', t.lblBkTotal);
            setText('btnConfirmBooking', t.btnConfirmBooking);
            setText('voucherBadge', t.voucherBadge);
            setText('voucherTitle', t.voucherTitle);
            setText('voucherHelpText', t.voucherHelpText);
            setText('btnVoucherDone', t.btnVoucherDone);
            setText('modalAuditTag', t.modalAuditTag);
            setText('lblAuditBarrio', t.lblAuditBarrio);
            setText('lblAuditPqrs', t.lblAuditPqrs);
            setText('dim1Label', t.dim1Label);
            setText('dim2Label', t.dim2Label);
            setText('dim3Label', t.dim3Label);
            setText('dim4Label', t.dim4Label);
            setText('lblAuditComment', t.lblAuditComment);
            setText('btnSubmitAudit', t.btnSubmitAudit);
            setText('modalPriceTitle', t.modalPriceTitle);
            setText('modalPriceDesc', t.modalPriceDesc);
            setText('refItem1', t.refItem1);
            setText('refItem2', t.refItem2);
            setText('refItem3', t.refItem3);
            setText('refItem4', t.refItem4);
            setText('refItem5', t.refItem5);
            setText('btnPriceGotIt', t.btnPriceGotIt);

            renderPublicCatalog();
            renderQrCheckpoints();
            if (document.getElementById('tab-aliado').classList.contains('active')) {
                renderMerchantDashboard();
            }
        }

        // =========================================================
        // TAB 1: PUBLIC CATALOG & QR CHECKPOINTS
