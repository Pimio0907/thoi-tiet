// Main application initialization
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Weather App Loading...');
    
    // Initialize location button
    const locationBtn = document.getElementById('locationBtn');
    if (locationBtn) {
        locationBtn.addEventListener('click', getUserLocation);
    }
    
    // Get user's current location on load
    getUserLocation();
});

function getUserLocation() {
    const locationBtn = document.getElementById('locationBtn');
    if (locationBtn) {
        locationBtn.innerHTML = '<i class="fas fa-spinner loading"></i>';
    }
    
    // Use advanced geolocation with fallback strategies
    getDeviceLocation(location => {
        console.log(`📍 Location acquired: ${location.latitude}, ${location.longitude} (Source: ${location.source})`);
        centerMapOnLocation(location.latitude, location.longitude, 10);
        
        if (locationBtn) {
            locationBtn.innerHTML = '<i class="fas fa-location-arrow"></i>';
        }
    });
}

function loadDefaultLocation() {
    // Default to Hanoi, Vietnam
    console.log(`📍 Using default location: Hanoi, Vietnam (${CONFIG.MAP.CENTER[0]}, ${CONFIG.MAP.CENTER[1]})`);
    centerMapOnLocation(CONFIG.MAP.CENTER[0], CONFIG.MAP.CENTER[1], CONFIG.MAP.DEFAULT_ZOOM);
}

// Handle window resize
window.addEventListener('resize', function() {
    if (map) {
        setTimeout(() => {
            map.invalidateSize();
        }, 250);
    }
});

// Log app info
console.log('%c🌍 Weather Map Application', 'color: #0ea5e9; font-size: 16px; font-weight: bold;');
console.log('%cAPI Configuration: ' + CONFIG.OPENWEATHER_API_KEY, 'color: #999;');
console.log('%cTo use real weather data, configure your OpenWeatherMap API key in js/config.js', 'color: #f59e0b;');
