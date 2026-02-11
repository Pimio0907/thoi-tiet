/**
 * Advanced Geolocation Module
 * Supports: HTML5 Geolocation, Google Maps API, IP-based Geolocation
 * Features: Real-time tracking, high accuracy, fallback strategies
 */

let currentWatchId = null;
let locationUpdateCallback = null;

/**
 * Get device location using multiple fallback strategies
 */
async function getDeviceLocation(callback) {
    locationUpdateCallback = callback;
    
    console.log('📍 Starting geolocation...');
    
    // Strategy 1: Try Google Maps API (if configured)
    if (CONFIG.GEOLOCATION.ENABLE_GOOGLE_API && CONFIG.GOOGLE_API_KEY !== 'YOUR_GOOGLE_API_KEY') {
        try {
            const location = await getGoogleGeolocation();
            if (location) {
                console.log('✅ Location via Google Maps API:', location);
                callback(location);
                
                // Start real-time tracking if enabled
                if (CONFIG.GEOLOCATION.ENABLE_WATCH) {
                    startLocationWatching();
                }
                return;
            }
        } catch (error) {
            console.warn('⚠️ Google Maps API failed:', error);
        }
    }
    
    // Strategy 2: Try HTML5 Geolocation API
    if (navigator.geolocation) {
        try {
            const location = await getHTML5Geolocation();
            if (location) {
                console.log('✅ Location via HTML5 Geolocation:', location);
                callback(location);
                
                // Start real-time tracking if enabled
                if (CONFIG.GEOLOCATION.ENABLE_WATCH) {
                    startLocationWatching();
                }
                return;
            }
        } catch (error) {
            console.warn('⚠️ HTML5 Geolocation failed:', error);
        }
    }
    
    // Strategy 3: Try IP-based geolocation (fallback)
    if (CONFIG.GEOLOCATION.USE_IP_GEOLOCATION) {
        try {
            const location = await getIPBasedGeolocation();
            if (location) {
                console.log('✅ Location via IP Geolocation:', location);
                callback(location);
                return;
            }
        } catch (error) {
            console.warn('⚠️ IP Geolocation failed:', error);
        }
    }
    
    // If all fail, use default location
    console.log('📍 Using default location');
    callback({
        latitude: CONFIG.MAP.CENTER[0],
        longitude: CONFIG.MAP.CENTER[1],
        accuracy: null,
        source: 'default'
    });
}

/**
 * Get location using Google Maps Geolocation API
 * More accurate than HTML5, uses WiFi and cell tower data
 */
async function getGoogleGeolocation() {
    if (CONFIG.GOOGLE_API_KEY === 'YOUR_GOOGLE_API_KEY') {
        console.warn('⚠️ Google API key not configured');
        return null;
    }
    
    try {
        // Get WiFi networks (requires specific permissions in browser)
        const response = await fetch('https://www.googleapis.com/geolocation/v1/geolocate?key=' + CONFIG.GOOGLE_API_KEY, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                considerIp: true  // Use IP address if WiFi not available
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.location) {
            return {
                latitude: data.location.lat,
                longitude: data.location.lng,
                accuracy: data.accuracy,
                source: 'google_maps'
            };
        }
        
        return null;
    } catch (error) {
        console.error('Google Geolocation error:', error);
        return null;
    }
}

/**
 * Get location using HTML5 Geolocation API
 * Standard browser API, requires user permission
 */
function getHTML5Geolocation() {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error('Geolocation not supported'));
            return;
        }
        
        navigator.geolocation.getCurrentPosition(
            position => {
                resolve({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                    accuracy: position.coords.accuracy,
                    timestamp: position.timestamp,
                    source: 'html5'
                });
            },
            error => {
                reject(new Error(`Geolocation error: ${error.message}`));
            },
            {
                timeout: CONFIG.GEOLOCATION.TIMEOUT,
                enableHighAccuracy: CONFIG.GEOLOCATION.HIGH_ACCURACY,
                maximumAge: 0  // Don't use cached position
            }
        );
    });
}

/**
 * Get location using IP-based geolocation (least accurate but no permissions needed)
 * Uses ip-api.com free service
 */
async function getIPBasedGeolocation() {
    try {
        const response = await fetch('https://ipapi.co/json/', {
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.latitude && data.longitude) {
            return {
                latitude: data.latitude,
                longitude: data.longitude,
                accuracy: 5000,  // IP geolocation is less accurate, ~5km
                city: data.city,
                country: data.country_code,
                source: 'ip_based'
            };
        }
        
        return null;
    } catch (error) {
        console.error('IP Geolocation error:', error);
        return null;
    }
}

/**
 * Start real-time location tracking (watchPosition)
 * Updates location automatically when device moves
 */
function startLocationWatching() {
    if (!navigator.geolocation) {
        console.warn('⚠️ Geolocation not supported');
        return;
    }
    
    // Stop existing watch if any
    if (currentWatchId !== null) {
        navigator.geolocation.clearWatch(currentWatchId);
    }
    
    console.log('📍 Starting real-time location tracking...');
    
    currentWatchId = navigator.geolocation.watchPosition(
        position => {
            const location = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                accuracy: position.coords.accuracy,
                altitude: position.coords.altitude,
                heading: position.coords.heading,
                speed: position.coords.speed,
                timestamp: position.timestamp,
                source: 'html5_watch'
            };
            
            console.log(`📍 Location updated: ${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)} (±${location.accuracy.toFixed(0)}m)`);
            
            // Update map and weather
            if (locationUpdateCallback) {
                centerMapOnLocation(location.latitude, location.longitude, Math.max(10, map.getZoom()));
            }
            loadWeatherData(location.latitude, location.longitude);
            
            // Update location info in sidebar
            updateLocationInfo(location);
        },
        error => {
            console.warn('⚠️ Tracking error:', error.message);
            stopLocationWatching();
        },
        {
            timeout: CONFIG.GEOLOCATION.TIMEOUT,
            enableHighAccuracy: CONFIG.GEOLOCATION.HIGH_ACCURACY,
            maximumAge: 0  // Real-time updates
        }
    );
}

/**
 * Stop real-time location tracking
 */
function stopLocationWatching() {
    if (currentWatchId !== null) {
        navigator.geolocation.clearWatch(currentWatchId);
        currentWatchId = null;
        console.log('📍 Location tracking stopped');
    }
}

/**
 * Update location info displayed in sidebar
 */
function updateLocationInfo(location) {
    const infoDiv = document.getElementById('weatherInfo');
    if (!infoDiv) return;
    
    const accuracyColor = location.accuracy < 100 ? '🟢' : 
                         location.accuracy < 500 ? '🟡' : '🔴';
    
    const speedKmh = location.speed ? (location.speed * 3.6).toFixed(1) : 'N/A';
    
    const trackingInfo = `
        <div style="background: #e0f2fe; border: 1px solid #0284c7; padding: 10px; border-radius: 6px; margin-top: 10px; font-size: 12px;">
            <strong>📍 Real-time Tracking:</strong>
            <div>Accuracy: ${accuracyColor} ±${location.accuracy.toFixed(0)}m</div>
            <div>Speed: ${speedKmh} km/h</div>
            <div>Source: ${location.source}</div>
            <div style="font-size: 11px; color: #666; margin-top: 5px;">Updated: ${new Date(location.timestamp).toLocaleTimeString('vi-VN')}</div>
        </div>
    `;
    
    // Append tracking info to weather info if it exists
    const existingTracking = infoDiv.querySelector('[style*="e0f2fe"]');
    if (existingTracking) {
        existingTracking.outerHTML = trackingInfo;
    } else if (infoDiv.innerHTML !== '<p class="info-placeholder">Click vào bản đồ để xem thời tiết</p>') {
        infoDiv.innerHTML += trackingInfo;
    }
}

/**
 * Force immediate location update
 */
function forceLocationUpdate() {
    console.log('⚠️ Forcing immediate location update...');
    getDeviceLocation(location => {
        centerMapOnLocation(location.latitude, location.longitude, 10);
        loadWeatherData(location.latitude, location.longitude);
    });
}

/**
 * Check if real-time tracking is active
 */
function isTrackingActive() {
    return currentWatchId !== null;
}
