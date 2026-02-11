// Weather data handling and display
let currentWeatherData = null;

function loadWeatherData(lat, lon) {
    showLoadingState();
    
    // Get weather data (real API or demo)
    getWeatherData(lat, lon)
        .then(data => {
            currentWeatherData = data;
            displayWeatherInfo(data, lat, lon);
            loadForecastData(lat, lon);
        })
        .catch(error => {
            console.error('❌ Error fetching weather:', error);
            // Fallback to demo data if API fails
            return getWeatherData(lat, lon);
        });
}

function displayWeatherInfo(data, lat, lon) {
    const infoDiv = document.getElementById('weatherInfo');
    
    // Extract data with fallbacks
    const temp = data.main?.temp || 25;
    const feelsLike = data.main?.feels_like || temp;
    const humidity = data.main?.humidity || 60;
    const pressure = data.main?.pressure || 1013;
    const windSpeed = data.wind?.speed || 0;
    const windDeg = data.wind?.deg || 0;
    const clouds = data.clouds?.all || 0;
    const visibility = (data.visibility || 10000) / 1000; // Convert to km
    const rain = data.rain?.['1h'] || 0;
    const description = data.weather?.[0]?.description || 'Clear';
    const weatherIcon = getWeatherIcon(data.weather?.[0]?.icon || '01d');
    const locationName = data.name || 'Unknown Location';
    const country = data.sys?.country || '';
    
    const windDirection = getWindDirection(windDeg);
    const uvIndex = getRandomUVIndex(); // API requires separate endpoint
    
    infoDiv.innerHTML = `
        <div class="location-name">
            📍 ${locationName}${country ? ', ' + country : ''}
        </div>
        <div class="location-coords" style="font-size: 12px; color: var(--text-light); margin-bottom: 10px;">
            ${lat.toFixed(4)}°N, ${Math.abs(lon).toFixed(4)}°${lon >= 0 ? 'E' : 'W'}
        </div>
        
        <div class="weather-icon">${weatherIcon}</div>
        <div class="temp-main">${Math.round(temp)}°C</div>
        <div class="weather-description">${description}</div>
        
        <div class="weather-details">
            <div class="weather-detail">
                <span class="weather-detail-label">🌡️ Cảm giác như</span>
                <span class="weather-detail-value">${Math.round(feelsLike)}°C</span>
            </div>
            <div class="weather-detail">
                <span class="weather-detail-label">💧 Độ ẩm</span>
                <span class="weather-detail-value">${humidity}%</span>
            </div>
            <div class="weather-detail">
                <span class="weather-detail-label">🔽 Áp suất</span>
                <span class="weather-detail-value">${pressure} hPa</span>
            </div>
            <div class="weather-detail">
                <span class="weather-detail-label">💨 Tốc độ gió</span>
                <span class="weather-detail-value">${windSpeed.toFixed(1)} m/s</span>
            </div>
            <div class="weather-detail">
                <span class="weather-detail-label">🧭 Hướng gió</span>
                <span class="weather-detail-value">${windDirection} (${windDeg}°)</span>
            </div>
            <div class="weather-detail">
                <span class="weather-detail-label">☁️ Mây</span>
                <span class="weather-detail-value">${clouds}%</span>
            </div>
            <div class="weather-detail">
                <span class="weather-detail-label">🌧️ Mưa (1h)</span>
                <span class="weather-detail-value">${rain.toFixed(1)} mm</span>
            </div>
            <div class="weather-detail">
                <span class="weather-detail-label">👁️ Tầm nhìn</span>
                <span class="weather-detail-value">${visibility.toFixed(1)} km</span>
            </div>
            <div class="weather-detail">
                <span class="weather-detail-label">☀️ Chỉ số UV</span>
                <span class="weather-detail-value">${uvIndex}/11</span>
            </div>
        </div>
    `;
}

function showLoadingState() {
    const infoDiv = document.getElementById('weatherInfo');
    infoDiv.innerHTML = `<p class="info-placeholder"><i class="fas fa-spinner loading"></i> Đang tải...</p>`;
}

function getWeatherIcon(iconCode) {
    const icons = {
        '01d': '☀️',
        '01n': '🌙',
        '02d': '⛅',
        '02n': '☁️',
        '03d': '☁️',
        '03n': '☁️',
        '04d': '☁️',
        '04n': '☁️',
        '09d': '🌧️',
        '09n': '🌧️',
        '10d': '🌦️',
        '10n': '🌧️',
        '11d': '⛈️',
        '11n': '⛈️',
        '13d': '❄️',
        '13n': '❄️',
        '50d': '🌫️',
        '50n': '🌫️'
    };
    return icons[iconCode] || '🌤️';
}

function getWindDirection(degree) {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(degree / 22.5) % 16;
    return directions[index];
}

function getRandomUVIndex() {
    // In real implementation, get from OpenWeatherMap UV API
    // For now, return random value
    return Math.floor(Math.random() * 11);
}

// Event listeners for layer toggles
document.getElementById('layerRain')?.addEventListener('change', function(e) {
    toggleWeatherLayer('rain', e.target.checked);
});

document.getElementById('layerTemp')?.addEventListener('change', function(e) {
    toggleWeatherLayer('temp', e.target.checked);
});

document.getElementById('layerWind')?.addEventListener('change', function(e) {
    toggleWeatherLayer('wind', e.target.checked);
});

document.getElementById('layerCloud')?.addEventListener('change', function(e) {
    toggleWeatherLayer('clouds', e.target.checked);
});
