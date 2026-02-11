// Map initialization and management
let map;
let weatherLayers = {};
let selectedMarker = null;

function initMap() {
    // Initialize Leaflet map
    map = L.map('map').setView(CONFIG.MAP.CENTER, CONFIG.MAP.DEFAULT_ZOOM);
    
    // Add base layer (OpenStreetMap)
    L.tileLayer(CONFIG.MAP.TILE_URL, {
        attribution: CONFIG.MAP.TILE_ATTRIBUTION,
        maxZoom: CONFIG.MAP.MAX_ZOOM,
        minZoom: CONFIG.MAP.MIN_ZOOM
    }).addTo(map);
    
    // Initialize weather layers
    initWeatherLayers();
    
    // Add click listener to map
    map.on('click', function(e) {
        handleMapClick(e.latlng.lat, e.latlng.lng);
    });
    
    console.log('✅ Map initialized');
}

function initWeatherLayers() {
    // Rain layer
    weatherLayers.rain = L.tileLayer(CONFIG.WEATHER_LAYERS.RAIN + '?appid=' + CONFIG.OPENWEATHER_API_KEY, {
        opacity: 0.7,
        maxZoom: 18
    });
    
    // Cloud layer
    weatherLayers.clouds = L.tileLayer(CONFIG.WEATHER_LAYERS.CLOUDS + '?appid=' + CONFIG.OPENWEATHER_API_KEY, {
        opacity: 0.6,
        maxZoom: 18
    });
    
    // Wind layer
    weatherLayers.wind = L.tileLayer(CONFIG.WEATHER_LAYERS.WIND + '?appid=' + CONFIG.OPENWEATHER_API_KEY, {
        opacity: 0.5,
        maxZoom: 18
    });
    
    // Temperature layer
    weatherLayers.temp = L.tileLayer(CONFIG.WEATHER_LAYERS.TEMP + '?appid=' + CONFIG.OPENWEATHER_API_KEY, {
        opacity: 0.6,
        maxZoom: 18
    });
    
    // Add default layers to map
    weatherLayers.rain.addTo(map);
    weatherLayers.temp.addTo(map);
    weatherLayers.wind.addTo(map);
    weatherLayers.clouds.addTo(map);
}

function toggleWeatherLayer(layerName, enabled) {
    if (!weatherLayers[layerName]) return;
    
    if (enabled) {
        map.addLayer(weatherLayers[layerName]);
    } else {
        map.removeLayer(weatherLayers[layerName]);
    }
}

function handleMapClick(lat, lon) {
    // Remove previous marker
    if (selectedMarker) {
        map.removeLayer(selectedMarker);
    }
    
    // Add new marker at clicked location
    selectedMarker = L.marker([lat, lon], {
        icon: L.icon({
            iconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwZWE1ZTkiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCI+PC9jaXJjbGU+PC9zdmc+',
            iconSize: [32, 32],
            iconAnchor: [16, 16]
        })
    }).addTo(map);
    
    // Center map on clicked location
    map.setView([lat, lon], Math.max(CONFIG.MAP.DEFAULT_ZOOM, map.getZoom()));
    
    // Load weather data for this location
    loadWeatherData(lat, lon);
}

function centerMapOnLocation(lat, lon, zoom = 10) {
    if (selectedMarker) {
        map.removeLayer(selectedMarker);
    }
    
    selectedMarker = L.marker([lat, lon]).addTo(map);
    map.setView([lat, lon], zoom);
    
    // Load weather data
    loadWeatherData(lat, lon);
}

// Initialize map on page load
document.addEventListener('DOMContentLoaded', function() {
    initMap();
});
