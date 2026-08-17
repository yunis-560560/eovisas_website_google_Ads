<template>

    <Head>
        <title>About Us</title>
        <meta name="description" content="Learn more about our company, mission, and team." />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap"
        rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="" />

    <link rel="stylesheet" href="https://eovisas.com/public-assets/style.css">
    

    </Head>

<div class="overflow-x-hidden w-full">
    <section class="py-16 text-center">
        <h1 class="text-4xl font-bold text-gray-900 mb-2">We’re here to</h1>
        <h2 class="text-4xl font-bold text-blue-600 mb-8">simplify your visa process</h2>
        <div class="relative max-w-5xl mx-auto">
            <!-- Black box content (on top) -->
            <div class="bg-black text-white px-6 pt-6 md:px-8 md:pt-8 pb-40 rounded-2xl relative z-20">
                <p>
                    Explore Overseas provides expert visa and travel documentation services to help individuals and families travel seamlessly. We simplify the complex immigration and visa application process, ensuring you are fully prepared for your journey with accurate and reliable guidance.
                </p>
            </div>

            <!-- Image behind with proper spacing -->
            <div class="-mt-24 relative z-20">
                <img src="https://eovisas.com/public-assets/images/team-meeting.jpg" alt="Team meeting"
                    class="rounded-2xl shadow-lg w-full max-w-4xl object-cover object-bottom mx-auto" style="
                    --clip-top: polygon(0 6%, 100% 0, 100% 100%, 0% 100%);
                    clip-path: var(--clip-top);
                    border-radius: 1rem;
                    " />
            </div>
        </div>

        <section class="stats-section mt-10">

            <div class="stats-wrapper">

                <template v-for="(stat, index) in stats" :key="index">

                    <div class="stat-box">

                        <h2 v-html="formatStat(stat.number)"></h2>

                        <p>
                            {{ stat.title }}
                        </p>

                    </div>
                </template>

            </div>

        </section>

        <!-- <h2 class="text-3xl font-bold text-gray-900 mb-2">We’re here for you</h2>
        <h3 class="text-3xl font-bold text-blue-600 mb-8">no matter where you are</h3>
        <div class="flex justify-center mb-12">
            <img src="https://eovisas.com/public-assets/images/image-removebg-preview.png" alt="Global presence" class="w-full max-w-2xl">
        </div> -->
    </section>
</div>
    <!-- travel section -->

    <div class="travel-map-container">
        <!-- Main Map Area (Left) -->
        <main class="map-section">
            <div class="map-header">
                <div class="header-main-row">
                    <h1>Interactive Travel Route Map</h1>

                </div>
                <p>Click any country pin or airport node on the map to calculate flight and visa requirements</p>
            </div>

            <div class="map-wrapper" id="map-wrapper">
                <!-- SVG map element created dynamically by D3 -->
                <div class="map-controls">
                    <button id="zoom-in" title="Zoom In"><i class="fa-solid fa-plus"></i></button>
                    <button id="zoom-out" title="Zoom Out"><i class="fa-solid fa-minus"></i></button>
                    <button id="zoom-reset" title="Reset View"><i class="fa-solid fa-arrows-to-eye"></i></button>
                </div>
                <div class="map-legend">
                    <div class="legend-item"><span class="legend-dot origin"></span>Origin</div>
                    <div class="legend-item"><span class="legend-dot destination"></span>Destination</div>
                    <div class="legend-item"><span class="legend-line"></span>Flight Path</div>
                </div>
                <!-- Interactive tooltip -->
                <div id="map-tooltip" class="tooltip hidden"></div>
                <!-- Floating help overlay -->
                <div class="map-floating-help" id="map-floating-help">
                    <i class="fa-solid fa-circle-info"></i> Click any country on the map to calculate route
                </div>
            </div>
        </main>

        <!-- Travel Planner Sidebar Card (Right) -->
        <aside class="sidebar-section">
            <div class="card planner-card">
                <div class="card-header">
                    <div class="header-title-row mt-10">
                        <i class="fa-solid fa-plane-departure plane-header-icon"></i>
                        <h2>Travel Planner Calculator</h2>
                    </div>
                    <p class="subtitle">Select your origin in India and destination country to calculate visa status and
                        flight parameters.</p>
                </div>

                <div class="card-body">
                    <!-- Origin Selector -->
                    <div class="form-group">
                        <label class="form-label">FROM (ORIGIN IN INDIA)</label>
                        <div class="custom-select-container" id="origin-select-container">
                            <button class="custom-select-trigger" id="origin-trigger">
                                <span class="trigger-icon"><i class="fa-solid fa-location-dot"></i></span>
                                <span class="trigger-text">Select origin state...</span>
                                <span class="chevron"><i class="fa-solid fa-chevron-down"></i></span>
                            </button>
                            <div class="custom-select-dropdown hidden" id="origin-dropdown">
                                <div class="search-box">
                                    <i class="fa-solid fa-magnifying-glass search-icon"></i>
                                    <input type="text" placeholder="Search origin state..." class="search-input"
                                        id="origin-search" autocomplete="off">
                                </div>
                                <ul class="options-list" id="origin-options">
                                    <!-- Populated dynamically via JS -->
                                </ul>
                            </div>
                        </div>
                    </div>

                    <!-- Destination Selector -->
                    <div class="form-group">
                        <label class="form-label">TO (DESTINATION COUNTRY)</label>
                        <div class="custom-select-container" id="destination-select-container">
                            <button class="custom-select-trigger" id="destination-trigger">
                                <span class="trigger-icon"><i class="fa-solid fa-globe"></i></span>
                                <span class="trigger-text">Select destination country...</span>
                                <span class="chevron"><i class="fa-solid fa-chevron-down"></i></span>
                            </button>
                            <div class="custom-select-dropdown hidden" id="destination-dropdown">
                                <div class="search-box">
                                    <i class="fa-solid fa-magnifying-glass search-icon"></i>
                                    <input type="text" placeholder="Search destination country..." class="search-input"
                                        id="destination-search" autocomplete="off">
                                </div>
                                <ul class="options-list" id="destination-options">
                                    <!-- Populated dynamically via JS -->
                                </ul>
                            </div>
                        </div>
                    </div>

                    <!-- Visual Flight Route Path Indicator (rendered when route selected) -->
                    <div class="route-indicator-container hidden" id="route-indicator">
                        <div class="route-indicator">
                            <span class="route-code" id="route-origin-code">HYD</span>
                            <div class="route-line-animation">
                                <div class="dot-line"></div>
                                <i class="fa-solid fa-plane plane-icon-anim"></i>
                            </div>
                            <span class="route-code" id="route-dest-code">DXB</span>
                        </div>
                    </div>

                    <!-- Stats Detail Grid -->
                    <div class="stats-grid">
                        <!-- Flight Time -->
                        <div class="stat-card">
                            <div class="stat-icon-wrapper blue-icon">
                                <i class="fa-regular fa-clock"></i>
                            </div>
                            <div class="stat-info">
                                <span class="stat-label">FLIGHT TIME</span>
                                <span class="stat-value" id="val-flight-time">-</span>
                            </div>
                        </div>

                        <!-- Visa Process Time -->
                        <div class="stat-card">
                            <div class="stat-icon-wrapper purple-icon">
                                <i class="fa-solid fa-bolt"></i>
                            </div>
                            <div class="stat-info">
                                <span class="stat-label">VISA PROCESS</span>
                                <span class="stat-value" id="val-visa-process">-</span>
                            </div>
                        </div>

                        <!-- Visa Type -->
                        <div class="stat-card">
                            <div class="stat-icon-wrapper green-icon">
                                <i class="fa-regular fa-id-card"></i>
                            </div>
                            <div class="stat-info">
                                <span class="stat-label">VISA TYPE</span>
                                <span class="stat-value" id="val-visa-type">-</span>
                            </div>
                        </div>

                        <!-- Estimated Landing -->
                        <div class="stat-card">
                            <div class="stat-icon-wrapper orange-icon">
                                <i class="fa-regular fa-calendar-check"></i>
                            </div>
                            <div class="stat-info">
                                <span class="stat-label">ESTIMATED LANDING</span>
                                <span class="stat-value" id="val-landing-date">-</span>
                            </div>
                        </div>
                    </div>

                    <!-- Interactive Callout -->
                    <div class="calculator-callout" id="calculator-callout">
                        <i class="fa-solid fa-circle-info"></i>
                        <span>Select origin & destination or click any country on the map to display instant
                            statistics.</span>
                    </div>

                    <!-- Action Buttons -->
                    <div class="action-buttons-container">
                        <a href="#" class="btn btn-primary hidden" id="apply-visa-btn" @click.prevent="openVisaInquiry">
                            <i class="fa-solid fa-arrow-up-right-from-square"></i> Apply Visa Online
                        </a>
                        <button class="btn btn-secondary hidden" id="reset-route-btn">
                            <i class="fa-solid fa-rotate-left"></i> Reset Route
                        </button>
                    </div>
                </div>
            </div>
        </aside>
    </div>

    <!-- Company Legal & Registration Details Section -->
    <section class="py-16 bg-white" id="legal-details">
        <div class="max-w-5xl mx-auto px-4">
            <!-- Section Header -->
            <div class="text-center mb-12">
                <div class="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                    </svg>
                    Government Registered Business
                </div>
                <h2 class="text-3xl font-bold text-gray-900 mb-3">
                    Legal &amp; <span class="text-blue-600">Registration Details</span>
                </h2>
                <p class="text-gray-500 max-w-xl mx-auto text-base">
                    Explore Overseas is a fully registered and compliant business operating under the laws of India.
                </p>
            </div>

            <!-- GST Certificate Badge -->
            <div class="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 md:p-8 text-white mb-8 flex flex-col md:flex-row items-start md:items-center gap-6">
                <div class="flex-shrink-0">
                    <div class="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/>
                        </svg>
                    </div>
                </div>
                <div class="flex-1">
                    <p class="text-blue-100 text-sm font-medium mb-1">Government of India — Form GST REG-06</p>
                    <h3 class="text-xl font-bold mb-2">GST Registration Certificate</h3>
                    <div class="flex flex-wrap gap-x-8 gap-y-2">
                        <div>
                            <span class="text-blue-200 text-xs uppercase tracking-wide">GST Identification Number</span>
                            <p class="font-mono font-bold text-lg tracking-widest text-yellow-300">36HGJPK6027H1Z5</p>
                        </div>
                        <div>
                            <span class="text-blue-200 text-xs uppercase tracking-wide">Date of Registration</span>
                            <p class="font-semibold">07 January 2026</p>
                        </div>
                        <div>
                            <span class="text-blue-200 text-xs uppercase tracking-wide">Type of Registration</span>
                            <p class="font-semibold">Regular</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Details Grid -->
            <div class="grid md:grid-cols-2 gap-6">

                <!-- Company Identity -->
                <div class="bg-gray-50 border border-gray-100 rounded-2xl p-6">
                    <div class="flex items-center gap-3 mb-5">
                        <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"/>
                            </svg>
                        </div>
                        <h3 class="text-lg font-bold text-gray-900">Company Identity</h3>
                    </div>
                    <div class="space-y-4">
                        <div class="flex flex-col">
                            <span class="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">Legal Name</span>
                            <span class="text-gray-800 font-semibold">PALLAPU PAVAN KUMAR</span>
                        </div>
                        <div class="h-px bg-gray-200"></div>
                        <div class="flex flex-col">
                            <span class="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">Trade Name</span>
                            <span class="text-gray-800 font-semibold">Explore Overseas (eovisas)</span>
                        </div>
                        <div class="h-px bg-gray-200"></div>
                        <div class="flex flex-col">
                            <span class="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">Constitution of Business</span>
                            <span class="text-gray-800 font-semibold">Proprietorship</span>
                        </div>
                    </div>
                </div>

                <!-- Proprietor Details -->
                <div class="bg-gray-50 border border-gray-100 rounded-2xl p-6">
                    <div class="flex items-center gap-3 mb-5">
                        <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"/>
                            </svg>
                        </div>
                        <h3 class="text-lg font-bold text-gray-900">Details of Proprietor</h3>
                    </div>
                    <div class="space-y-4">
                        <div class="flex flex-col">
                            <span class="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">Name</span>
                            <span class="text-gray-800 font-semibold">PALLAPU PAVAN KUMAR</span>
                        </div>
                        <div class="h-px bg-gray-200"></div>
                        <div class="flex flex-col">
                            <span class="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">Designation / Status</span>
                            <span class="text-gray-800 font-semibold">Proprietor</span>
                        </div>
                        <div class="h-px bg-gray-200"></div>
                        <div class="flex flex-col">
                            <span class="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">Resident of State</span>
                            <span class="text-gray-800 font-semibold">Telangana</span>
                        </div>
                    </div>
                </div>

                <!-- Principal Place of Business (Full Width) -->
                <div class="md:col-span-2 bg-gray-50 border border-gray-100 rounded-2xl p-6">
                    <div class="flex items-center gap-3 mb-5">
                        <div class="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                            <svg class="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/>
                                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/>
                            </svg>
                        </div>
                        <h3 class="text-lg font-bold text-gray-900">Address of Principal Place of Business</h3>
                    </div>
                    <div class="grid md:grid-cols-3 gap-6">
                        <div class="flex flex-col">
                            <span class="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">Floor / Flat No.</span>
                            <span class="text-gray-800 font-semibold">SF 5&amp;6, Plot No. 148, Door No. 2-22-283/3F/NR, Second Floor</span>
                        </div>
                        <div class="flex flex-col">
                            <span class="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">Premises / Building</span>
                            <span class="text-gray-800 font-semibold">SAROJA COMPLEX</span>
                        </div>
                        <div class="flex flex-col">
                            <span class="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">Road / Street</span>
                            <span class="text-gray-800 font-semibold">Bhagyanagar Colony</span>
                        </div>
                        <div class="flex flex-col">
                            <span class="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">Nearby Landmark</span>
                            <span class="text-gray-800 font-semibold">Kukatpally</span>
                        </div>
                        <div class="flex flex-col">
                            <span class="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">City / Town</span>
                            <span class="text-gray-800 font-semibold">Hyderabad</span>
                        </div>
                        <div class="flex flex-col">
                            <span class="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">District / State / PIN</span>
                            <span class="text-gray-800 font-semibold">Medchal Malkajgiri, Telangana — 500072</span>
                        </div>
                    </div>
                </div>

            </div>

            <!-- Our Office Locations -->
            <div class="mt-8">
                <h3 class="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/>
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/>
                    </svg>
                    Our Office Locations
                </h3>
                <div class="grid md:grid-cols-3 gap-5">

                    <!-- Hyderabad -->
                    <a href="https://share.google/Vxr8m2QmdYe5HEnQD" target="_blank" rel="noopener noreferrer"
                        class="group bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200">
                        <div class="flex items-center gap-3 mb-3">
                            <div class="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                                <span class="text-white text-xs font-bold">HYD</span>
                            </div>
                            <h4 class="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">Hyderabad</h4>
                        </div>
                        <p class="text-gray-500 text-sm leading-relaxed">
                            2nd floor, No. 16, EXPLORE OVERSEAS | VISA CONSULTANCY in KUKATPALLY, Saroja Complex, Kukatpally Housing Board Rd, near Metro Station, Bhagya Nagar Colony, Kukatpally, Hyderabad, Telangana 500072
                        </p>
                        <div class="mt-3 flex items-center gap-1 text-blue-600 text-xs font-semibold">
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/>
                            </svg>
                            View on Maps
                        </div>
                    </a>

                    <!-- Bangalore -->
                    <a href="https://share.google/DssrbxCtDUrVeztbC" target="_blank" rel="noopener noreferrer"
                        class="group bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200">
                        <div class="flex items-center gap-3 mb-3">
                            <div class="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                                <span class="text-white text-xs font-bold">BLR</span>
                            </div>
                            <h4 class="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">Bangalore</h4>
                        </div>
                        <p class="text-gray-500 text-sm leading-relaxed">
                            EXPLORE OVERSEAS | VISA CONSULTANCY in HSR Layout, 1st floor, 54/1, 24th main, Parangipalya Main Rd, beside my chicken centre and more, 2nd Sector, opposite, HSR Layout, Bengaluru, Karnataka 560102
                        </p>
                        <div class="mt-3 flex items-center gap-1 text-blue-600 text-xs font-semibold">
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/>
                            </svg>
                            View on Maps
                        </div>
                    </a>

                    <!-- Mumbai -->
                    <a href="https://share.google/0eV1ss7gVvoFpkoMt" target="_blank" rel="noopener noreferrer"
                        class="group bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200">
                        <div class="flex items-center gap-3 mb-3">
                            <div class="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                                <span class="text-white text-xs font-bold">MUM</span>
                            </div>
                            <h4 class="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">Mumbai</h4>
                        </div>
                        <p class="text-gray-500 text-sm leading-relaxed">
                            Office no 1, Ground floor, Yashoda Building, 179/A, Lady Jamshedji Rd, opposite Airtel Gallery, behind Blue Dart Courier, Dadar West, Dadar, Mumbai, Maharashtra 400028
                        </p>
                        <div class="mt-3 flex items-center gap-1 text-blue-600 text-xs font-semibold">
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/>
                            </svg>
                            View on Maps
                        </div>
                    </a>

                </div>
            </div>

            <!-- Compliance Footer Note -->
            <div class="mt-8 flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-xl p-4">
                <svg class="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"/>
                </svg>
                <p class="text-blue-700 text-sm">
                    This registration certificate is issued by the <strong>Government of India, Goods and Services Tax Network</strong>, and is required to be prominently displayed at all places of business in the State of Telangana.
                </p>
            </div>
        </div>
    </section>

    <section class="pb-16 bg-gray-50 pt-10">
        <div class="max-w-5xl mx-auto px-4">
            <div class="mb-12">
                <h2 class="text-2xl font-bold text-gray-900 mb-6">
                    Our <span class="text-blue-600">Mission</span>
                </h2>
                <div class="grid md:grid-cols-5 gap-6 text-left">
                    <div class="font-semibold text-gray-800">Unmatched service</div>
                    <div class="md:col-span-4 text-gray-700">
                        Support travelers, students, and professionals with their international travel plans through clear, guided visa assistance.
                    </div>
                    <div class="font-semibold text-gray-800">Specific</div>
                    <div class="md:col-span-4 text-gray-700">
                        Explore Overseas’ core expertise lies in our ability to support clients in understanding, analyzing, and executing the complex requirements of international visas and immigration.
                    </div>
                    <div class="font-semibold text-gray-800">Experience</div>
                    <div class="md:col-span-4 text-gray-700">
                        Years of experience working with and assisting a wide range of clients from individuals seeking tourist visas to students pursuing education abroad and professionals seeking work permits.
                    </div>
                    <div class="font-semibold text-gray-800">Technology</div>
                    <div class="md:col-span-4 text-gray-700">
                        The best combination of technology and dedicated human support for a seamless application process.
                    </div>
                </div>
            </div>

            <div>
                <h2 class="text-2xl font-bold text-gray-900 mb-6">
                    Our <span class="text-blue-600">Commitment</span>
                </h2>
                <div class="grid md:grid-cols-5 gap-6 text-left">
                    <div class="font-semibold text-gray-800">Ethics</div>
                    <div class="md:col-span-4 text-gray-700">
                        Ethics for Explore Overseas means ensuring complete confidentiality of your personal data and travel documentation. A client must be reassured by the fact that their application is handled with the utmost security and integrity.
                    </div>
                    <div class="font-semibold text-gray-800">Quality</div>
                    <div class="md:col-span-4 text-gray-700">
                        Explore Overseas is committed to ensuring that our advice and document preparation are based on the latest embassy guidelines, thorough research, and internal quality assurance.
                    </div>
                    <div class="font-semibold text-gray-800">Continuity</div>
                    <div class="md:col-span-4 text-gray-700">
                        Explore Overseas considers that building long-term relationships with our clients is key to their satisfaction and the quality of the services provided.
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="py-16 bg-black lg:px-0 px-3" id="contact">
        <div class="max-w-5xl mx-auto  flex flex-col md:flex-row  overflow-hidden shadow-lg">
            <div class="md:w-1/2 bg-black text-white md:px-20 sm:px-5 flex flex-col justify-between">
                <div>
                    <h2 class="text-3xl font-bold mb-2">Our contact details</h2>
                    <p class="mb-8 text-lg">Let’s connect</p>
                    <div class="ms-4 flex items-center mb-4">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_1008_1383)">
                                <path
                                    d="M0.342 4.54899C0.464494 4.01226 0.765616 3.53303 1.19605 3.18978C1.62648 2.84654 2.16071 2.65963 2.71125 2.65967H17.2913C17.8418 2.65963 18.376 2.84654 18.8064 3.18978C19.2369 3.53303 19.538 4.01226 19.6605 4.54899L10.0013 10.4527L0.342 4.54899ZM0.28125 5.93652V14.5679L7.3319 10.2449L0.28125 5.93652ZM8.49587 10.9581L0.513315 15.8509C0.710542 16.2668 1.02182 16.6181 1.41093 16.864C1.80004 17.1098 2.25098 17.2401 2.71125 17.2397H17.2913C17.7514 17.2398 18.2022 17.1092 18.5911 16.8631C18.98 16.6171 19.291 16.2656 19.488 15.8497L11.5054 10.9569L10.0013 11.8767L8.49587 10.9569V10.9581ZM12.6706 10.2461L19.7213 14.5679V5.93652L12.6706 10.2449V10.2461Z"
                                    fill="white" />
                            </g>
                            <defs>
                                <clipPath id="clip0_1008_1383">
                                    <rect width="19.44" height="19.44" fill="white"
                                        transform="translate(0.280273 0.229736)" />
                                </clipPath>
                            </defs>
                        </svg>

                        <a href="mailto:{{ siteSettings?.contactEmails[0] ?? 'support@eovisas.com' }}" class="ms-2 text-blue-500 hover:text-blue-700">
                            {{ siteSettings?.contactEmails[0] ?? 'support@eovisas.com' }}
                        </a>
                    </div>
                    <div class="mb-4 bg-white text-white rounded-lg">
                        <div class="flex items-center px-4 py-3">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_1008_1387)">
                                    <path fill-rule="evenodd" clip-rule="evenodd"
                                        d="M2.5721 1.17052C2.78469 0.958242 3.03997 0.793572 3.32102 0.68742C3.60207 0.581267 3.90247 0.536056 4.20231 0.554782C4.50215 0.573508 4.79459 0.655743 5.06025 0.796039C5.32591 0.936334 5.55872 1.13149 5.74325 1.36856L7.92417 4.17035C8.32391 4.6843 8.46485 5.35376 8.3069 5.98556L7.64229 8.64641C7.60793 8.78423 7.60979 8.92859 7.64768 9.06548C7.68558 9.20236 7.75822 9.32713 7.85856 9.42766L10.8438 12.4129C10.9445 12.5135 11.0694 12.5862 11.2066 12.6241C11.3437 12.662 11.4883 12.6638 11.6263 12.6292L14.2859 11.9646C14.5977 11.8866 14.9231 11.8806 15.2376 11.9469C15.5521 12.0132 15.8474 12.1501 16.1011 12.3473L18.9029 14.527C19.9101 15.3107 20.0025 16.7991 19.101 17.6994L17.8446 18.9557C16.9455 19.8548 15.6018 20.2497 14.3491 19.8086C11.1429 18.6805 8.2319 16.845 5.83194 14.4383C3.42538 12.0387 1.5899 9.12811 0.461642 5.92238C0.0218122 4.67093 0.416687 3.32593 1.31579 2.42683L2.5721 1.17052Z"
                                        fill="black" />
                                </g>
                                <defs>
                                    <clipPath id="clip0_1008_1387">
                                        <rect width="19.44" height="19.44" fill="white"
                                            transform="translate(0.280273 0.549683)" />
                                    </clipPath>
                                </defs>
                            </svg>
                            <span class="text-black ms-2">
                                <a href="tel:9515813111" target="_blank" rel="noopener noreferrer">
                                    {{ siteSettings?.contactNumbers ?? '9515813111' }}
                                </a>
                            </span>
                        </div>
                    </div>
                    <div class="flex ms-4 items-center mb-8">
                        <svg width="20" height="23" viewBox="0 0 20 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M10.0003 11.5898C10.6685 11.5898 11.2408 11.3675 11.7171 10.923C12.1925 10.4792 12.4303 9.94546 12.4303 9.32176C12.4303 8.69806 12.1925 8.16394 11.7171 7.71941C11.2408 7.27564 10.6685 7.05376 10.0003 7.05376C9.33202 7.05376 8.76016 7.27564 8.28469 7.71941C7.80841 8.16394 7.57027 8.69806 7.57027 9.32176C7.57027 9.94546 7.80841 10.4792 8.28469 10.923C8.76016 11.3675 9.33202 11.5898 10.0003 11.5898ZM10.0003 22.9298C6.74002 20.3405 4.30516 17.9352 2.69569 15.7141C1.08541 13.4937 0.280273 11.4386 0.280273 9.54856C0.280273 6.71356 1.25754 4.45501 3.21207 2.77291C5.16579 1.09081 7.42852 0.249756 10.0003 0.249756C12.572 0.249756 14.8348 1.09081 16.7885 2.77291C18.743 4.45501 19.7203 6.71356 19.7203 9.54856C19.7203 11.4386 18.9155 13.4937 17.3061 15.7141C15.6958 17.9352 13.2605 20.3405 10.0003 22.9298Z"
                                fill="white" />
                        </svg>

                        <span class="ms-2"><a href="https://share.google/0eV1ss7gVvoFpkoMt" target="_blank" rel="noopener noreferrer">
                            Banglore, India
                        </a></span>
                    </div>

                    <div class="flex ms-4 items-center mb-8">
                        <svg width="20" height="23" viewBox="0 0 20 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M10.0003 11.5898C10.6685 11.5898 11.2408 11.3675 11.7171 10.923C12.1925 10.4792 12.4303 9.94546 12.4303 9.32176C12.4303 8.69806 12.1925 8.16394 11.7171 7.71941C11.2408 7.27564 10.6685 7.05376 10.0003 7.05376C9.33202 7.05376 8.76016 7.27564 8.28469 7.71941C7.80841 8.16394 7.57027 8.69806 7.57027 9.32176C7.57027 9.94546 7.80841 10.4792 8.28469 10.923C8.76016 11.3675 9.33202 11.5898 10.0003 11.5898ZM10.0003 22.9298C6.74002 20.3405 4.30516 17.9352 2.69569 15.7141C1.08541 13.4937 0.280273 11.4386 0.280273 9.54856C0.280273 6.71356 1.25754 4.45501 3.21207 2.77291C5.16579 1.09081 7.42852 0.249756 10.0003 0.249756C12.572 0.249756 14.8348 1.09081 16.7885 2.77291C18.743 4.45501 19.7203 6.71356 19.7203 9.54856C19.7203 11.4386 18.9155 13.4937 17.3061 15.7141C15.6958 17.9352 13.2605 20.3405 10.0003 22.9298Z"
                                fill="white" />
                        </svg>

                        <span class="ms-2"><a href="https://share.google/DssrbxCtDUrVeztbC" target="_blank" rel="noopener noreferrer">
                            Mumbai, India
                        </a></span>
                    </div>

                    <div class="flex ms-4 items-center mb-8">
                        <svg width="20" height="23" viewBox="0 0 20 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M10.0003 11.5898C10.6685 11.5898 11.2408 11.3675 11.7171 10.923C12.1925 10.4792 12.4303 9.94546 12.4303 9.32176C12.4303 8.69806 12.1925 8.16394 11.7171 7.71941C11.2408 7.27564 10.6685 7.05376 10.0003 7.05376C9.33202 7.05376 8.76016 7.27564 8.28469 7.71941C7.80841 8.16394 7.57027 8.69806 7.57027 9.32176C7.57027 9.94546 7.80841 10.4792 8.28469 10.923C8.76016 11.3675 9.33202 11.5898 10.0003 11.5898ZM10.0003 22.9298C6.74002 20.3405 4.30516 17.9352 2.69569 15.7141C1.08541 13.4937 0.280273 11.4386 0.280273 9.54856C0.280273 6.71356 1.25754 4.45501 3.21207 2.77291C5.16579 1.09081 7.42852 0.249756 10.0003 0.249756C12.572 0.249756 14.8348 1.09081 16.7885 2.77291C18.743 4.45501 19.7203 6.71356 19.7203 9.54856C19.7203 11.4386 18.9155 13.4937 17.3061 15.7141C15.6958 17.9352 13.2605 20.3405 10.0003 22.9298Z"
                                fill="white" />
                        </svg>

                        <span class="ms-2"><a href="https://share.google/Vxr8m2QmdYe5HEnQD" target="_blank" rel="noopener noreferrer">
                            Hyderabad, India
                        </a></span>
                    </div>

                    <div class="ms-4 mb-8 overflow-hidden rounded-xl border border-gray-700">
                        <!-- <iframe
                            :src="siteSettings?.google_map_link ?? 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.2782537206426!2d78.4015889!3d17.494225800000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91ec06bb34d5%3A0x5bd8512fdba2a2d5!2sEXPLORE%20OVERSEAS%20%7C%20VISA%20CONSULTANCY%20in%20KUKATPALLY!5e0!3m2!1sen!2sin!4v1774076359389!5m2!1sen!2sin'"
                            class="w-full h-[220px]"
                            style="border:0;"
                            allowfullscreen
                            loading="lazy">
                        </iframe> -->
                    </div>
                </div>
                <div class="flex space-x-6 lg:mt-8 mt-2 ms-4 mb-8">
                    <a href="https://www.facebook.com/profile.php?id=61585859645757" aria-label="Facebook" class="hover:text-white">
                        <i class="pi pi-facebook"></i>
                    </a>
                    <a href="https://www.instagram.com/exploreoverseass" aria-label="Instagram" class="hover:text-white">
                        <i class="pi pi-instagram"></i>
                    </a>
                    <a href="https://www.linkedin.com/company/explore-overseas" aria-label="linkedin" class="hover:text-white">
                        <i class="pi pi-linkedin"></i>
                    </a>
                </div>
            </div>
            <div class="md:w-1/2 bg-white lg:px-10 px-5 pb-10 rounded">
                <form class="space-y-6" @submit="submitForm">
                    <div>
                        <!-- <label class="block text-purple-800 font-semibold mb-2">I’m interested in…</label>
                        <div class="flex flex-wrap gap-3">
                            <label
                                :class="[
                                    'px-6 py-3 rounded-lg font-medium cursor-pointer flex items-center border border-gray-200',
                                    interest === 'UI/UX design' ? 'bg-black text-white shadow ring-2 ring-black border-black' : 'bg-white text-gray-400'
                                ]"
                            >
                                <input type="radio" name="interest" value="UI/UX design" class="sr-only" v-model="interest">
                                UI/UX design
                            </label>
                            <label
                                :class="[
                                    'px-6 py-3 rounded-lg font-medium cursor-pointer flex items-center border border-gray-200',
                                    interest === 'Web design' ? 'bg-black text-white shadow ring-2 ring-black border-black' : 'bg-white text-gray-400'
                                ]"
                            >
                                <input type="radio" name="interest" value="Web design" class="sr-only" v-model="interest">
                                Web design
                            </label>
                            <label
                                :class="[
                                    'px-6 py-3 rounded-lg font-medium cursor-pointer flex items-center border border-gray-200',
                                    interest === 'Graphic design' ? 'bg-black text-white shadow ring-2 ring-black border-black' : 'bg-white text-gray-400'
                                ]"
                            >
                                <input type="radio" name="interest" value="Graphic design" class="sr-only" v-model="interest">
                                Graphic design
                            </label>
                            <label
                                :class="[
                                    'px-6 py-3 rounded-lg font-medium cursor-pointer flex items-center border border-gray-200',
                                    interest === 'Design system' ? 'bg-black text-white shadow ring-2 ring-black border-black' : 'bg-white text-gray-400'
                                ]"
                            >
                                <input type="radio" name="interest" value="Design system" class="sr-only" v-model="interest">
                                Design system
                            </label>
                            <label
                                :class="[
                                    'px-6 py-3 rounded-lg font-medium cursor-pointer flex items-center border border-gray-200',
                                    interest === 'Other' ? 'bg-black text-white shadow ring-2 ring-black border-black' : 'bg-white text-gray-400'
                                ]"
                            >
                                <input type="radio" name="interest" value="Other" class="sr-only" v-model="interest">
                                Other
                            </label>
                        </div> -->
                    </div>
                    <h3>
                        Contact Us
                    </h3>
                    <div>
                        <input id="name" type="text"
                            class="w-full border-b-2 border-gray-300  bg-transparent py-2 text-black placeholder-gray-400 focus:outline-none focus:border-b-2 focus:border-black"
                            placeholder="Your name" v-model="form.name" />
                        <span v-if="error.name" class="text-red-500 text-sm">{{ error.name }}</span>
                    </div>
                    <div>
                        <input type="email"
                            class="w-full border-b-2 border-gray-300  bg-transparent py-2 text-black placeholder-gray-400 focus:outline-none focus:border-b-2 focus:border-black"
                            placeholder="Your email" v-model="form.email" />
                        <span v-if="error.email" class="text-red-500 text-sm">{{ error.email }}</span>
                    </div>
                    <div>
                        <input type="text"
                            class="w-full border-b-2 border-gray-300 bg-transparent py-2 text-black placeholder-gray-400 focus:outline-none focus:border-b-2 focus:border-black "
                            placeholder="Your message" v-model="form.message" />
                        <span v-if="error.message" class="text-red-500 text-sm">{{ error.message }}</span>
                    </div>
                    <div class="pt-8">
                        <button type="submit"
                            class=" px-5 flex items-center justify-center gap-2 bg-black text-white font-semibold py-4 rounded-xl shadow hover:bg-gray-900 transition">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path d="M22 2L11 13"></path>
                                <path d="M22 2l-7 20-4-9-9-4 20-7z"></path>
                            </svg>
                            Send Message
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </section>

    <!-- Visa Inquiry Dialog -->

    <Dialog v-model:visible="dialogInquiryForm" header="Visa Inquiry" modal class="p-dialog-custom w-[90vw] md:w-[500px]">
        <div class="flex flex-col gap-4">
            <p class="text-gray-600 mb-2">Please fill out the form below to inquire about the {{ pendingVisaTitle }} for {{ inquiryForm.country || 'your destination' }}.</p>
            <form @submit.prevent="submitInquiry" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Name <span class="text-red-500">*</span></label>
                    <InputText v-model="inquiryForm.name" class="w-full" required />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Mobile Number <span class="text-red-500">*</span></label>
                    <InputText v-model="inquiryForm.mobile" type="tel" class="w-full" required />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Email <span class="text-red-500">*</span></label>
                    <InputText v-model="inquiryForm.email" type="email" class="w-full" required />
                </div>
                <div ref="countryDropdownRef" class="relative">
                    <label class="block text-sm font-medium text-gray-700 mb-1">Country to Travel <span class="text-red-500">*</span></label>
                    <div class="relative">
                        <input
                            type="text"
                            v-model="countrySearch"
                            @input="onCountrySearchInput"
                            @focus="showCountryDropdown = true"
                            @keydown.down.prevent="highlightedCountryIndex = Math.min(highlightedCountryIndex + 1, filteredInquiryCountries.length - 1)"
                            @keydown.up.prevent="highlightedCountryIndex = Math.max(highlightedCountryIndex - 1, 0)"
                            @keydown.enter.prevent="selectInquiryCountry(filteredInquiryCountries[highlightedCountryIndex])"
                            @keydown.escape="showCountryDropdown = false"
                            placeholder="Search country..."
                            class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                            required
                            autocomplete="off"
                        />
                        <span v-if="countrySearch" @click="clearCountrySearch" class="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600 text-xs">✕</span>
                    </div>
                    <!-- Dropdown Results -->
                    <ul
                        v-if="showCountryDropdown && filteredInquiryCountries.length > 0"
                        class="absolute z-50 w-full bg-white border border-gray-200 rounded-md shadow-lg mt-1 max-h-52 overflow-y-auto"
                    >
                        <li
                            v-for="(dest, idx) in filteredInquiryCountries"
                            :key="dest.slug"
                            @click="selectInquiryCountry(dest)"
                            class="px-3 py-2 cursor-pointer text-sm flex items-center gap-2 transition-colors"
                            :class="idx === highlightedCountryIndex ? 'bg-primary-50 text-primary-700' : 'hover:bg-gray-100'"
                        >
                            <span>{{ dest.name }}</span>
                        </li>
                    </ul>
                    <div
                        v-if="showCountryDropdown && countrySearch.trim() && filteredInquiryCountries.length === 0"
                        class="absolute z-50 w-full bg-white border border-gray-200 rounded-md shadow-lg mt-1 px-3 py-2 text-sm text-gray-500"
                    >
                        No destinations found
                    </div>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Visa Type <span class="text-red-500">*</span></label>
                    <select
                        v-model="inquiryForm.visaType"
                        required
                        class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white"
                    >
                        <option value="" disabled>Select visa type</option>
                        <option value="Business Visa">Business Visa</option>
                        <option value="Tourist Visa">Tourist Visa</option>
                        <option value="Student Visa">Student Visa</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Date of Travel <span class="text-red-500">*</span></label>
                    <DatePicker v-model="inquiryForm.travelDate" class="w-full" showIcon iconDisplay="input" required />
                </div>
                <div class="flex gap-4 mt-6">
                    <Button type="submit" label="Submit" :loading="isSubmitting" severity="contrast" class="w-full !bg-primary-600 !text-white" />
                    <a :href="`tel:${siteSettings?.contactNumbers}`" class="w-full block">
                        <Button type="button" label="Inquiry Call" icon="pi pi-phone" severity="secondary" class="w-full" />
                    </a>
                </div>
            </form>
        </div>
    </Dialog>
</template>


<script setup lang="ts">
import { Head, usePage } from '@inertiajs/vue3';
import { incrementHappyClients } from '@inertiajs/vue3';
import FrontLayout from '@/Layouts/FrontLayout.vue'
import { computed, ref, onMounted, onUnmounted } from 'vue';
import { useForm } from '@inertiajs/vue3';
import contactstore from '../../routes/contactstore';
import { useToast } from 'primevue/usetoast';
import type { Style } from 'primevue';

const stats = usePage().props.stats
const formatStat = (value) => {
    return value.replace('★', '<span class="star">★</span>')
}
const form = useForm({
    name: '',
    email: '',
    message: '',
});
const pageProps = usePage();
const toast = useToast();


function submitForm(e: Event) {
    e.preventDefault();
    form.post(contactstore.url(), {
        preserveScroll: true,
        onSuccess: (pageProps: any) => {
            form.reset();
            const message = pageProps.props?.value?.flash?.message;
            toast.add({ severity: 'success', summary: 'Success', detail: message || 'We Will Contact You Soon', life: 3000 });
        },
        onError: (errors: Record<string, string>) => {
            toast.add({ severity: 'error', summary: 'Error', detail: 'Please fill all fields correctly', life: 3000 });
        },
    });
}

// --- Visa Inquiry Logic ---
const dialogInquiryForm = ref(false);
const pendingVisaTitle = ref('Visa');
const inquiryForm = ref({
    name: '',
    mobile: '',
    email: '',
    country: '',
    visaType: '',
    travelDate: null as any
});
const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbycGUiDF8sFg2MiHrwSjQ90E8-EX5IzKaoHTSF0cgRsCkKAufGDWl6Q5psPYDTVVxvx/exec';

const countrySearch = ref('');
const showCountryDropdown = ref(false);
const highlightedCountryIndex = ref(0);
const countryDropdownRef = ref<HTMLElement | null>(null);

const allDestinations = computed(() => {
    const dests = pageProps.props?.destinations as Array<{ name: string; slug: string }> | null;
    return Array.isArray(dests) ? dests : [];
});

const filteredInquiryCountries = computed(() => {
    const normalizedSearch = countrySearch.value.trim().toLowerCase();
    if (!normalizedSearch) return allDestinations.value;
    return allDestinations.value.filter(dest => dest.name.toLowerCase().includes(normalizedSearch));
});

const onCountrySearchInput = () => {
    showCountryDropdown.value = true;
    highlightedCountryIndex.value = 0;
    inquiryForm.value.country = '';
};

const selectInquiryCountry = (dest: { name: string; slug: string } | undefined) => {
    if (!dest) return;
    inquiryForm.value.country = dest.name;
    countrySearch.value = dest.name;
    showCountryDropdown.value = false;
    highlightedCountryIndex.value = 0;
};

const clearCountrySearch = () => {
    countrySearch.value = '';
    inquiryForm.value.country = '';
    showCountryDropdown.value = false;
};

const handleCountryClickOutside = (event: MouseEvent) => {
    if (countryDropdownRef.value && !countryDropdownRef.value.contains(event.target as Node)) {
        showCountryDropdown.value = false;
    }
};

const openVisaInquiry = () => {
    const destElem = document.getElementById('val-destination');
    const visaTypeElem = document.getElementById('val-visa-type');
    
    let countryName = '';
    const triggerTextElem = document.querySelector('#destination-trigger .trigger-text');
    if (triggerTextElem && triggerTextElem.innerText && triggerTextElem.innerText !== 'Select destination country...') {
        countryName = triggerTextElem.innerText.trim();
    } else if (destElem) {
        countryName = destElem.innerText.trim();
    }

    const rawVisaType = visaTypeElem ? visaTypeElem.innerText : '';
    
    let mappedVisaType = '';
    if (rawVisaType.toLowerCase().includes('tourist')) mappedVisaType = 'Tourist Visa';
    else if (rawVisaType.toLowerCase().includes('business')) mappedVisaType = 'Business Visa';
    else if (rawVisaType.toLowerCase().includes('student')) mappedVisaType = 'Student Visa';
    else mappedVisaType = '';

    const finalCountry = countryName && countryName !== '-' ? countryName : '';
    inquiryForm.value.country = finalCountry;
    countrySearch.value = finalCountry;
    inquiryForm.value.visaType = mappedVisaType;
    pendingVisaTitle.value = mappedVisaType || 'Visa';
    
    showCountryDropdown.value = false;
    dialogInquiryForm.value = true;
};

const isSubmitting = ref(false);

const submitInquiry = async () => {
    // Fallback if they typed a country but didn't select from dropdown
    if (!inquiryForm.value.country && countrySearch.value) {
        inquiryForm.value.country = countrySearch.value;
    }

    if (!inquiryForm.value.country) {
        toast.add({ severity: 'warn', summary: 'Missing Field', detail: 'Please select a country to travel.', life: 3000 });
        return;
    }
    if (!inquiryForm.value.visaType) {
        toast.add({ severity: 'warn', summary: 'Missing Field', detail: 'Please select a visa type.', life: 3000 });
        return;
    }

    const rawDate = inquiryForm.value.travelDate;
    let travelDateFormatted = '';
    if (rawDate) {
        try {
            travelDateFormatted = new Date(rawDate).toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
        } catch (e) {
            travelDateFormatted = String(rawDate);
        }
    }

    const payload = {
        name:       inquiryForm.value.name,
        mobile:     inquiryForm.value.mobile,
        email:      inquiryForm.value.email,
        country:    inquiryForm.value.country,
        visaType:   inquiryForm.value.visaType,
        travelDate: travelDateFormatted
    };

    const params = new URLSearchParams(payload);
    
    isSubmitting.value = true;

    try {
        await fetch(`${GOOGLE_SHEET_URL}?${params.toString()}`, {
            method: 'GET',
            mode: 'no-cors'
        });

        incrementHappyClients();
        toast.add({ severity: 'success', summary: 'Success', detail: 'Inquiry submitted successfully. Our team will contact you soon.', life: 4000 });
        
        dialogInquiryForm.value = false;
        inquiryForm.value = { name: '', mobile: '', email: '', country: '', visaType: '', travelDate: null };
        countrySearch.value = '';
        showCountryDropdown.value = false;
    } catch (err) {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to submit inquiry. Please try again.', life: 4000 });
    } finally {
        isSubmitting.value = false;
    }
};

const error = computed(() => {
    return form.errors;
});

const siteSettings = computed(() => {
    return pageProps.props?.siteSettings as any;
});

defineOptions({
    layout: FrontLayout,
})

onMounted(() => {
    document.addEventListener('click', handleCountryClickOutside);

    const initializeMap = () => {

        setTimeout(() => {

            if ((window as any).initTravelMap) {

                (window as any).initTravelMap();

            }

        }, 100);

    };

    // Scripts already loaded
    if ((window as any).initTravelMap) {

        initializeMap();

        return;
    }

    // First load only
    const leafletScript = document.createElement('script');

    leafletScript.src =
        'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';

    leafletScript.onload = () => {

        const dbScript = document.createElement('script');

        dbScript.src = 'https://eovisas.com/public-assets/database.js';

        dbScript.onload = () => {

            const appScript = document.createElement('script');

            appScript.src = 'https://eovisas.com/public-assets/app.js';

            appScript.onload = initializeMap;

            document.body.appendChild(appScript);
        };

        document.body.appendChild(dbScript);
    };

    document.body.appendChild(leafletScript);

});

onUnmounted(() => {
    document.removeEventListener('click', handleCountryClickOutside);
});


</script>



<style scoped>

.stats-section{
    width: 100%;
    padding: 80px 20px;
    background: #fff;
}

.stats-wrapper{
    max-width: 1400px;
    margin: auto;
    display: flex;
    align-items: center;
    justify-content: center;
}

.stat-box{
    flex: 1;
    text-align: center;
    padding: 0 30px;
}

.stat-box h2{
    font-size: 64px;
    font-weight: 800;
    color: #1e88ff;
    margin-bottom: 15px;
    line-height: 1;
}

.stat-box p{
    font-size: 14px;
    color: #6b7280;
    font-weight: 700;
    letter-spacing: 2px;
    line-height: 1.8;
}

.stat-divider{
    width: 1px;
    height: 180px;
    background: #e5e7eb;
}

.star{
    color: #18a0fb;
    font-size: 58px;
    vertical-align: middle;
}

@media(max-width: 992px){

    .stats-wrapper{
        flex-wrap: wrap;
        gap: 40px;
    }

    .stat-divider{
        display: none;
    }

    .stat-box{
        min-width: 220px;
    }
}

@media(max-width: 768px){

    .stat-box h2{
        font-size: 44px;
    }

    .stat-box p{
        font-size: 13px;
    }
}

</style>
