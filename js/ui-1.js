window.__uiChunks.push(`
<!-- Top Navigation Bar -->
<header class="bg-navy-900 text-white sticky top-0 z-40 shadow-lg border-b border-navy-800">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="flex flex-wrap items-center justify-between py-3 gap-3">
<!-- Brand Logo -->
<div class="flex items-center gap-3 cursor-pointer" onclick="switchTab('turista')">
<svg class="w-11 h-11 rounded-xl shadow-md border border-white/15 shrink-0" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="sunGrad" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" stop-color="#FFD000"/>
<stop offset="100%" stop-color="#FF7B00"/>
</linearGradient>
</defs>
<rect width="100" height="100" rx="20" fill="#04244C"/>
<line x1="22" y1="34" x2="30" y2="39" stroke="#FFD000" stroke-width="4" stroke-linecap="round"/>
<line x1="30" y1="22" x2="36" y2="29" stroke="#FFD000" stroke-width="4" stroke-linecap="round"/>
<line x1="41" y1="16" x2="43" y2="24" stroke="#FFD000" stroke-width="4" stroke-linecap="round"/>
<line x1="53" y1="15" x2="52" y2="23" stroke="#FFD000" stroke-width="4" stroke-linecap="round"/>
<circle cx="52" cy="48" r="23" fill="url(#sunGrad)"/>
<path d="M52 24 L52 29 M48 31 C48 27, 56 27, 56 31 L58 39 L46 39 Z M43 39 L61 39 L61 42 L43 42 Z M44 42 L60 42 L60 55 L44 55 Z M40 55 L64 55 L64 67 L40 67 Z" fill="#04244C"/>
<rect x="49" y="45" width="6" height="8" rx="3" fill="url(#sunGrad)"/>
<path d="M48 67 A4 4 0 0 1 56 67 Z" fill="url(#sunGrad)"/>
<path d="M22 68 Q40 76, 56 66 T82 70 Q64 58, 46 66 T22 68 Z" fill="#00D8F6"/>
<path d="M28 77 Q46 85, 62 75 T80 79 Q64 69, 48 76 T28 77 Z" fill="#00D8F6"/>
</svg>
<div>
<div class="flex items-center gap-1.5">
<span class="text-xl font-extrabold tracking-tight text-white">Cartagena</span>
<span class="text-xl font-extrabold tracking-tight text-caribe-500">Viva</span>
</div>
<p id="navSubtitle" class="text-[11px] text-slate-300 font-medium">Plataforma Intermediaria • Precios Justos</p>
</div>
</div>
<!-- Right Actions: Reference Prices & Language -->
<div class="flex items-center gap-2 sm:gap-3">
<button onclick="openPriceGuideModal()" class="flex items-center gap-2 bg-solar-500 hover:bg-solar-400 text-navy-950 font-bold text-xs sm:text-sm px-3.5 py-2 rounded-xl shadow transition">
<i class="fa-solid fa-scale-balanced"></i>
<span id="btnRefPrices">Precios de Referencia</span>
</button>
<div class="relative">
<select id="langSelector" onchange="changeLanguage(this.value)" class="appearance-none bg-navy-800 border border-navy-700 text-white text-xs sm:text-sm font-bold pl-3 pr-7 py-2 rounded-xl focus:outline-none focus:border-caribe-500 cursor-pointer">
<option value="es">🌐 ES</option>
<option value="en">🌐 EN</option>
<option value="fr">🌐 FR</option>
<option value="pt">🌐 PT</option>
</select>
<i class="fa-solid fa-chevron-down text-[10px] text-slate-300 absolute right-2.5 top-3 pointer-events-none"></i>
</div>
</div>
</div>
<!-- Role Navigation Tabs -->
<nav class="flex gap-2 pb-3 overflow-x-auto no-scrollbar">
<button id="tabBtn-turista" onclick="switchTab('turista')" class="tab-btn active flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-caribe-500 text-navy-950 shadow transition shrink-0">
<i class="fa-solid fa-compass"></i>
<span id="tabLabelTurista">Explorar Cartagena</span>
</button>
<button id="tabBtn-aliado" onclick="switchTab('aliado')" class="tab-btn flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-navy-800 text-slate-200 hover:bg-navy-700 transition shrink-0">
<i class="fa-solid fa-store"></i>
<span id="tabLabelAliado">Perfil Aliado (Agencia / Gastrobar)</span>
</button>
<button id="tabBtn-creadores" onclick="switchTab('creadores')" class="tab-btn flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-navy-800 text-slate-200 hover:bg-navy-700 transition shrink-0">
<i class="fa-solid fa-shield-halved text-caribe-400"></i>
<span id="tabLabelCreadores">Panel Creadores</span>
</button>
</nav>
</div>
</header>
<!-- Main Content Container -->
<main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
<!-- ========================================================= -->
<!-- TAB 1: VISTA TURISTA / USUARIO ("EXPLORAR CARTAGENA")     -->
<!-- ========================================================= -->
<section id="tab-turista" class="tab-content active space-y-6">
<!-- Hero Banner with Cartagena Walled City & Colonial Balconies Illustration -->
<div class="relative rounded-3xl overflow-hidden shadow-xl border border-navy-800 bg-navy-900 min-h-[290px] flex items-center">
<svg class="absolute inset-0 w-full h-full object-cover" viewBox="0 0 1200 380" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="skyHero" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" stop-color="#021938"/>
<stop offset="55%" stop-color="#06376B"/>
<stop offset="100%" stop-color="#0E5A8A"/>
</linearGradient>
<linearGradient id="sunHero" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" stop-color="#FFE100"/>
<stop offset="100%" stop-color="#FF8800"/>
</linearGradient>
<linearGradient id="seaHero" x1="0%" y1="0%" x2="0%" y2="100%">
<stop offset="0%" stop-color="#033366"/>
<stop offset="100%" stop-color="#005F8C"/>
</linearGradient>
</defs>
<rect width="1200" height="380" fill="url(#skyHero)"/>
<g stroke="#FFD000" stroke-width="7" stroke-linecap="round">
<line x1="690" y1="125" x2="718" y2="138"/>
<line x1="720" y1="88" x2="742" y2="108"/>
<line x1="762" y1="62" x2="774" y2="88"/>
<line x1="812" y1="54" x2="812" y2="82"/>
</g>
<circle cx="835" cy="175" r="95" fill="url(#sunHero)"/>
<g class="gull-anim" fill="none" stroke="#7CC4E8" stroke-width="2.5" stroke-linecap="round">
<path d="M620 125 Q630 116 640 125 Q650 116 660 125"/>
<path d="M665 142 Q673 135 681 142 Q689 135 697 142"/>
</g>
<rect x="615" y="212" width="290" height="58" fill="#F5A623"/>
<rect x="625" y="202" width="22" height="12" fill="#F5A623"/>
<rect x="665" y="202" width="22" height="12" fill="#F5A623"/>
<rect x="705" y="202" width="22" height="12" fill="#F5A623"/>
<rect x="775" y="135" width="76" height="80" rx="6" fill="#04244C"/>
<path d="M783 135 C783 102, 843 102, 843 135 Z" fill="#04244C"/>
<rect x="809" y="88" width="8" height="20" fill="#04244C"/>
<rect x="802" y="148" width="22" height="28" rx="11" fill="#FFB703"/>
<path d="M798 270 L798 232 A15 15 0 0 1 828 232 L828 270 Z" fill="#04244C"/>
<rect x="975" y="95" width="225" height="185" fill="#FF9F1C"/>
<polygon points="960,95 1200,55 1200,95" fill="#C84B31"/>
<rect x="965" y="158" width="120" height="12" fill="#04244C"/>
<rect x="985" y="112" width="32" height="46" fill="#04244C"/>
<rect x="1032" y="112" width="32" height="46" fill="#04244C"/>
<g fill="#E61C66">
<circle cx="972" cy="155" r="14"/><circle cx="988" cy="168" r="16"/><circle cx="968" cy="182" r="13"/>
<circle cx="992" cy="195" r="15"/><circle cx="976" cy="212" r="12"/><circle cx="1095" cy="95" r="14"/>
</g>
<rect x="0" y="270" width="1200" height="110" fill="url(#seaHero)"/>
<ellipse cx="790" cy="295" rx="95" ry="12" fill="#FFB703" opacity="0.45"/>
<path class="wave-anim-1" d="M0 305 Q180 285 360 305 T720 305 T1080 305 L1200 305 L1200 322 Q1020 302 840 322 T480 322 T120 322 L0 322 Z" fill="#00D8F6" opacity="0.55"/>
<path class="wave-anim-2" d="M0 338 Q220 318 440 338 T880 338 L1200 338 L1200 360 Q980 340 760 360 T320 360 L0 360 Z" fill="#00D8F6" opacity="0.75"/>
</svg>
<div class="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-transparent"></div>
<div class="relative z-10 p-6 sm:p-10 max-w-2xl space-y-4">
<div class="inline-flex items-center gap-2 bg-caribe-500/20 border border-caribe-400/40 text-caribe-300 text-xs font-bold px-3 py-1.5 rounded-full">
<i class="fa-solid fa-chart-line"></i>`
);
