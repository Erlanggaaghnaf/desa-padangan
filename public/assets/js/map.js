(function () {
    'use strict';

    // Mencegah peta dibuat dua kali jika template memuat blok ini kembali.
    if (window.__padanganInteractiveMapV2Started) return;
    window.__padanganInteractiveMapV2Started = true;

    const mapElement = document.getElementById('padangan-interactive-map');
    const statusElement = document.getElementById('padangan-map-status');
    const sectionElement = document.getElementById('padangan-map-section') || mapElement;
    if (!mapElement || !statusElement) return;

    // GeoJSON lokal: letakkan file di assets/data/ngantru-villages.geojson.
    // Path dihitung relatif terhadap file assets/js/home.js agar tetap berfungsi pada localhost maupun hosting.
    const scriptElement = document.currentScript;
    const boundaryUrl = scriptElement && scriptElement.src
        ? new URL('../data/ngantru-villages.geojson', scriptElement.src).href
        : 'assets/data/ngantru-villages.geojson';

    // Tampilan awal: cakupan sekitar Kecamatan Ngantru, bukan tampilan seluruh dunia.
    // Titik pusat kecamatan dari referensi wilayah publik.
    const districtOverviewCenter = [-8.0275, 111.9399];
    const districtOverviewZoom = 12.8;

    // Titik referensi Desa Padangan dari PDF geografi pengguna: 8°01'16.5"S, 111°57'36.3"E.
    // Fokus tetap menggunakan koordinat ini agar tidak terlalu zoom jika geometri API tidak lengkap.
    const padanganFocusCenter = [-8.02125, 111.9600833];
    const padanganFocusZoom = 13.7;

    // Interest Point statis. Koordinat perkiraan dari Plus Code listing Balai Desa (XX94+JQR); verifikasi lagi sebelum produksi.
    const interestPoints = [
        {
            name: 'Balai Desa Padangan',
            category: 'Pemerintahan',
            lat: -8.0308875,
            lng: 111.956890625,
            description: 'Pusat pemerintahan Desa Padangan.',
            mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Balai+Desa+Padangan+Ngantru+Tulungagung'
        }
    ];

    let map = null;
    let boundaryLayer = null;
    let padanganGroup = null;
    let sectionIsVisible = false;
    let initialFocusDone = false;

    function setStatus(message, hide) {
        statusElement.textContent = message;
        statusElement.style.display = hide ? 'none' : 'block';
    }

    function loadCss() {
        return new Promise(function (resolve) {
            const existing = document.querySelector('link[data-padangan-leaflet-css="1"]');
            if (existing) {
                if (existing.sheet) { resolve(); return; }
                existing.addEventListener('load', resolve, { once: true });
                existing.addEventListener('error', resolve, { once: true });
                return;
            }
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
            link.dataset.padanganLeafletCss = '1';
            link.onload = resolve;
            link.onerror = resolve;
            document.head.appendChild(link);
        });
    }

    function loadLeaflet() {
        return new Promise(function (resolve, reject) {
            if (window.L) { resolve(); return; }
            const existing = document.querySelector('script[data-padangan-leaflet-js="1"]');
            if (existing) {
                existing.addEventListener('load', resolve, { once: true });
                existing.addEventListener('error', function () {
                    reject(new Error('Pustaka Leaflet gagal dimuat.'));
                }, { once: true });
                return;
            }
            const script = document.createElement('script');
            script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
            script.dataset.padanganLeafletJs = '1';
            script.onload = resolve;
            script.onerror = function () {
                reject(new Error('Pustaka peta Leaflet gagal dimuat. Periksa koneksi internet atau CDN.'));
            };
            document.head.appendChild(script);
        });
    }

    function parseMaybeJson(value) {
        if (typeof value !== 'string') return value;
        try { return JSON.parse(value); } catch (error) { return null; }
    }

    // Menangani FeatureCollection GeoJSON lokal maupun format pembungkus jika suatu saat diperlukan.
    function normalizeGeoJson(payload) {
        if (payload && payload.type === 'FeatureCollection' && Array.isArray(payload.features)) {
            return payload;
        }
        if (payload && payload.data && payload.data.type === 'FeatureCollection' && Array.isArray(payload.data.features)) {
            return payload.data;
        }

        let rows = [];
        if (Array.isArray(payload)) rows = payload;
        else if (payload && Array.isArray(payload.features)) rows = payload.features;
        else if (payload && Array.isArray(payload.data)) rows = payload.data;
        else if (payload && payload.data) rows = [payload.data];
        else if (payload && payload.geometry) rows = [payload];

        const features = rows.map(function (row) {
            if (!row) return null;
            if (row.type === 'Feature' && row.geometry) return row;

            let geometry = row.geometry || row.geojson || row.geo_json || row.boundary || row.geom;
            geometry = parseMaybeJson(geometry);
            if (geometry && geometry.type === 'Feature') return geometry;
            if (geometry && geometry.type === 'FeatureCollection' && Array.isArray(geometry.features)) {
                return geometry.features;
            }
            if (!geometry || !geometry.type || !geometry.coordinates) return null;

            const properties = Object.assign({}, row.properties || row);
            delete properties.geometry;
            delete properties.geojson;
            delete properties.geo_json;
            delete properties.boundary;
            delete properties.geom;
            return { type: 'Feature', properties: properties, geometry: geometry };
        }).flat().filter(function (feature) {
            return feature && feature.type === 'Feature' && feature.geometry;
        });

        if (!features.length) {
            return { type: 'FeatureCollection', features: [] };
        }
        return { type: 'FeatureCollection', features: features };
    }

    function escapeHtml(value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
        });
    }

    function getProps(feature) {
        return (feature && feature.properties) || {};
    }

    function getVillageName(feature) {
        const p = getProps(feature);
        const candidates = [
            p.village_name, p.village, p.nama_desa, p.nama, p.name_id,
            p.name, p.desa, p.NAMOBJ, p.NAME_4, p.NAME, p.region_name
        ];
        const value = candidates.find(function (candidate) {
            return typeof candidate === 'string' && candidate.trim() !== '';
        });
        return value ? value.trim().replace(/^(Desa|Kelurahan)\s+/i, '') : 'Wilayah desa';
    }

    function isPadangan(feature) {
        return getVillageName(feature).toLocaleLowerCase('id-ID').includes('padangan');
    }

    function featureStyle(feature) {
        const highlighted = isPadangan(feature);
        return {
            color: highlighted ? '#14532d' : '#475569',
            weight: highlighted ? 2.5 : 1.35,
            opacity: 0.98,
            fillColor: highlighted ? '#2F855A' : '#d7e2eb',
            // Opasitas dinaikkan supaya area desa lain terlihat jelas di atas peta dasar.
            fillOpacity: highlighted ? 0.58 : 0.34
        };
    }

    function createLegend() {
        const legend = L.control({ position: 'bottomright' });
        legend.onAdd = function () {
            const div = L.DomUtil.create('div', 'padangan-map-legend');
            div.style.cssText = 'background:rgba(255,255,255,.96);padding:10px 12px;border-radius:10px;box-shadow:0 1px 5px rgba(0,0,0,.18);font:12px/1.6 Arial,sans-serif;color:#334155;';
            div.innerHTML = '<strong style="display:block;margin-bottom:4px">Legenda</strong>' +
                '<div><span style="display:inline-block;width:12px;height:12px;background:#2F855A;border:1px solid #17603D;margin-right:6px;vertical-align:-2px"></span>Desa Padangan</div>' +
                '<div><span style="display:inline-block;width:12px;height:12px;background:#cbd5e1;border:1px solid #64748b;margin-right:6px;vertical-align:-2px"></span>Desa lainnya</div>' +
                '<div><span style="display:inline-block;width:9px;height:9px;background:#2563eb;border-radius:50%;margin:0 8px 0 2px;vertical-align:1px"></span>Interest Point</div>';
            L.DomEvent.disableClickPropagation(div);
            return div;
        };
        legend.addTo(map);
    }

    function focusMapOnPadangan() {
        // Mulai animasi ketika section masuk viewport; tidak menunggu API GeoJSON.
        // Dengan begitu animasi tidak tertunda atau berpindah berdasarkan geometri yang keliru.
        if (initialFocusDone || !sectionIsVisible || !map) return;
        initialFocusDone = true;
        map.invalidateSize({ animate: false, pan: false });

        const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion) {
            map.setView(padanganFocusCenter, padanganFocusZoom, { animate: false });
            return;
        }

        // Jeda kecil setelah peta ditampilkan menghindari animasi terasa tersentak.
        window.setTimeout(function () {
            if (!map) return;
            map.flyTo(padanganFocusCenter, padanganFocusZoom, {
                duration: 1.8,
                easeLinearity: 0.18,
                noMoveStart: false
            });
        }, 180);
    }

    function observeSectionEntry() {
        if (!('IntersectionObserver' in window)) {
            sectionIsVisible = true;
            focusMapOnPadangan();
            return;
        }

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
                    sectionIsVisible = true;
                    focusMapOnPadangan();
                    observer.disconnect(); // Animasi otomatis hanya sekali per pemuatan halaman.
                }
            });
        }, { threshold: [0.2] });
        observer.observe(sectionElement);
    }

    function initMap() {
        // Interaksi tetap global, tetapi tampilan awal langsung berada di cakupan Kecamatan Ngantru.
        map = L.map(mapElement, {
            minZoom: 2,
            maxZoom: 19,
            zoomControl: true,
            scrollWheelZoom: true,
            zoomAnimation: true
            // Tidak memakai maxBounds agar peta dapat dijelajahi secara global.
        }).setView(districtOverviewCenter, districtOverviewZoom);

        const streetLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            minZoom: 2,
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>'
        });

        const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            minZoom: 2,
            maxZoom: 19,
            attribution: 'Tiles &copy; Esri &mdash; Sources: Esri, Maxar, Earthstar Geographics, and the GIS User Community'
        });

        streetLayer.addTo(map); // Tampilan awal adalah peta jalan.
        L.control.layers({
            'Jalan (OpenStreetMap)': streetLayer,
            'Satelit (Esri)': satelliteLayer
        }, null, { position: 'topright', collapsed: true }).addTo(map);

        interestPoints.forEach(function (point) {
            const marker = L.marker([point.lat, point.lng], {
                title: point.name,
                alt: point.name
            }).addTo(map);
            marker.bindPopup(
                '<div style="min-width:180px">' +
                '<strong>' + escapeHtml(point.name) + '</strong>' +
                '<div style="color:#64748b;font-size:12px;margin:3px 0 6px">' + escapeHtml(point.category) + '</div>' +
                '<div style="font-size:13px;margin-bottom:8px">' + escapeHtml(point.description) + '</div>' +
                '<a href="' + escapeHtml(point.mapsUrl) + '" target="_blank" rel="noopener noreferrer">Buka petunjuk di Google Maps</a>' +
                '</div>'
            );
        });

        createLegend();
        setStatus('Peta siap. Memuat batas desa dari file lokal...', false);
        observeSectionEntry();

        const controller = new AbortController();
        const requestTimeout = window.setTimeout(function () { controller.abort(); }, 15000);

        fetch(boundaryUrl, {
            method: 'GET',
            headers: { 'Accept': 'application/geo+json, application/json' },
            signal: controller.signal
        })
            .then(function (response) {
                if (!response.ok) throw new Error('Layanan batas desa memberi respons HTTP ' + response.status + '.');
                return response.json();
            })
            .then(function (payload) {
                const geojson = normalizeGeoJson(payload);
                boundaryLayer = L.geoJSON(geojson, {
                    style: featureStyle,
                    onEachFeature: function (feature, layer) {
                        const name = getVillageName(feature);
                        if (isPadangan(feature)) {
                            // Simpan geometri Padangan agar animasi bisa menyorot poligonnya, bukan sekadar titik.
                            if (!padanganGroup) padanganGroup = L.featureGroup();
                            padanganGroup.addLayer(layer);
                        }
                        layer.bindTooltip(escapeHtml(name), { sticky: true, direction: 'top', opacity: 0.95 });
                        layer.bindPopup('<strong>' + escapeHtml(name) + '</strong><br><span style="font-size:12px;color:#64748b">Kecamatan Ngantru, Kabupaten Tulungagung</span>');
                        layer.on({
                            mouseover: function () {
                                layer.setStyle({ weight: 2.8, color: '#1e293b', fillOpacity: isPadangan(feature) ? 0.72 : 0.44 });
                                if (layer.bringToFront) layer.bringToFront();
                            },
                            mouseout: function () {
                                if (boundaryLayer) boundaryLayer.resetStyle(layer);
                            }
                        });
                    }
                }).addTo(map);

                const loadedCount = boundaryLayer.getLayers().length;
                const hasPadanganBoundary = !!(padanganGroup && padanganGroup.getLayers().length > 0);

                if (loadedCount === 0) {
                    setStatus('Peta dasar aktif, tetapi respons layanan tidak berisi geometri batas desa.', false);
                } else if (!hasPadanganBoundary) {
                    setStatus('Batas wilayah diterima (' + loadedCount + ' fitur), tetapi nama Padangan tidak ditemukan. Data perlu diperiksa.', false);
                } else if (loadedCount < 13) {
                    setStatus('Baru ' + loadedCount + ' fitur batas desa yang diterima; Kecamatan Ngantru memiliki 13 desa/kelurahan. Batas mungkin belum lengkap.', false);
                } else {
                    setStatus('Batas desa dimuat (' + loadedCount + ' wilayah). Klik wilayah untuk melihat nama desa.', false);
                    window.setTimeout(function () {
                        if (statusElement && statusElement.textContent.indexOf('Batas desa dimuat (') === 0) setStatus('', true);
                    }, 3500);
                }
            })
            .catch(function (error) {
                console.error('Gagal memuat GeoJSON batas desa:', error);
                setStatus('Batas desa lokal gagal dimuat. Pastikan file assets/data/ngantru-villages.geojson tersedia dan dapat diakses.', false);
            })
            .finally(function () {
                window.clearTimeout(requestTimeout);
                focusMapOnPadangan();
            });

        window.setTimeout(function () { map.invalidateSize({ animate: false, pan: false }); }, 400);
        window.addEventListener('resize', function () {
            if (map) map.invalidateSize({ animate: false, pan: false });
        });
    }

    Promise.all([loadCss(), loadLeaflet()])
        .then(initMap)
        .catch(function (error) {
            console.error(error);
            setStatus('Peta gagal dimuat. Periksa koneksi internet atau pemuatan CDN Leaflet.', false);
        });
})();
