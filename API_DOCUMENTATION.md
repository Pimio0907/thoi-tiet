# 📚 Weather Map - API & Architecture Documentation

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (Browser)                    │
│  ┌────────────────────────────────────────────────────┐ │
│  │  HTML/CSS/JavaScript                              │ │
│  │  - Leaflet.js (Maps)                              │ │
│  │  - Chart.js (Forecasts)                           │ │
│  │  - Vanilla JS (Logic)                             │ │
│  └────────────────────────────────────────────────────┘ │
└────────────────┬────────────────────────────────────────┘
                 │ HTTPS
        ┌────────┴──────────────────┐
        ▼                           ▼
┌──────────────────────┐  ┌──────────────────────┐
│ OpenWeatherMap API   │  │ Nominatim API        │
│ (Weather Data)       │  │ (Address Search)     │
│                      │  │                      │
│ - Current Weather    │  │ - Geocoding          │
│ - Forecast           │  │ - Reverse Geocoding  │
│ - Layers (Rain/Wind) │  │ - Address Details    │
└──────────────────────┘  └──────────────────────┘
```

## 🔗 Frontend APIs & Libraries

### Leaflet.js (Maps)
```javascript
// Initialize map
const map = L.map('map').setView([lat, lon], zoom);

// Add tile layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

// Add marker
L.marker([lat, lon]).addTo(map);

// Handle click
map.on('click', function(e) {
    console.log(e.latlng.lat, e.latlng.lng);
});

// Toggle layer
map.addLayer(layer);
map.removeLayer(layer);
```

### Chart.js (Forecast Charts)
```javascript
new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['6h', '12h', '18h', '24h'],
        datasets: [{
            label: 'Temperature',
            data: [20, 22, 25, 23],
            borderColor: '#ef4444'
        }]
    }
});
```

### Geolocation API (User Location)
```javascript
navigator.geolocation.getCurrentPosition(
    position => {
        const { latitude, longitude } = position.coords;
    },
    error => { console.log(error); }
);
```

## 🌐 Backend APIs

### 1. OpenWeatherMap API

#### Current Weather
```
GET https://api.openweathermap.org/data/2.5/weather
Parameters:
  - lat: latitude
  - lon: longitude
  - appid: API key
  - units: 'metric' for Celsius

Response:
{
  "main": {
    "temp": 28,
    "feels_like": 30,
    "humidity": 65,
    "pressure": 1013
  },
  "weather": [{
    "main": "Clear",
    "description": "clear sky",
    "icon": "01d"
  }],
  "wind": {
    "speed": 5.2,
    "deg": 210
  },
  "clouds": { "all": 20 },
  "visibility": 10000,
  "name": "Hanoi"
}
```

#### 5-Day Forecast
```
GET https://api.openweathermap.org/data/2.5/forecast
Parameters:
  - lat: latitude
  - lon: longitude
  - appid: API key
  - units: 'metric'

Response:
{
  "list": [
    {
      "dt": 1644000000,
      "main": { "temp": 25, "feels_like": 27, ... },
      "weather": [{ "main": "Clouds", ... }],
      "wind": { "speed": 3.5, "deg": 180 },
      "clouds": { "all": 50 },
      "rain": { "3h": 0.5 }
    }
  ]
}
```

#### Weather Tiles/Layers
```
Rain Layer:
https://maps.openweathermap.org/maps/2.0/weather/RA0/{z}/{x}/{y}.png?appid={API_KEY}

Temperature Layer:
https://maps.openweathermap.org/maps/2.0/weather/TA2/{z}/{x}/{y}.png?appid={API_KEY}

Wind Layer:
https://maps.openweathermap.org/maps/2.0/weather/WND0/{z}/{x}/{y}.png?appid={API_KEY}

Cloud Layer:
https://maps.openweathermap.org/maps/2.0/weather/CL0/{z}/{x}/{y}.png?appid={API_KEY}
```

### 2. Nominatim API (Address Search)

#### Search
```
GET https://nominatim.openstreetmap.org/search
Parameters:
  - q: search query
  - format: 'json'
  - limit: number of results

Response:
[
  {
    "place_id": 12345,
    "name": "Hanoi",
    "lat": "21.0285",
    "lon": "105.8542",
    "display_name": "Hanoi, Vietnam",
    "address": {
      "city": "Hanoi",
      "country": "Vietnam"
    }
  }
]
```

#### Reverse Geocoding
```
GET https://nominatim.openstreetmap.org/reverse
Parameters:
  - lat: latitude
  - lon: longitude
  - format: 'json'

Response:
{
  "address": {
    "house_number": "123",
    "road": "Le Thai To Street",
    "city": "Hanoi",
    "province": "Ha Noi",
    "country": "Vietnam"
  },
  "lat": "21.0285",
  "lon": "105.8542"
}
```

## 📁 Code Structure

### js/config.js
- Configuration constants
- API endpoints
- Map settings
- Demo data generation

### js/map.js
- Map initialization
- Layer management
- Marker handling
- Click handlers

### js/weather.js
- Weather data fetching
- Data formatting
- UI update
- Weather icon mapping

### js/forecast.js
- Forecast data loading
- Chart generation
- Tab switching
- Data grouping

### js/search.js
- Address search
- Nominatim API calls
- Result display
- Location selection

### js/app.js
- Application initialization
- Event listeners
- Geolocation
- Error handling

## 🔐 API Keys & Security

### Development
```javascript
// In config.js
OPENWEATHER_API_KEY: 'your_dev_key_here'
```

**⚠️ Don't commit API keys to Git!**

### Production
Use backend proxy to hide API keys:

```javascript
// Frontend calls backend
fetch('/api/weather?lat=x&lon=y')
    .then(r => r.json())
    .then(data => display(data));

// Backend proxies to OpenWeatherMap
app.get('/api/weather', (req, res) => {
    const apiKey = process.env.OPENWEATHER_API_KEY;
    // Fetch from OpenWeatherMap
    // Return to frontend
});
```

## 📊 Data Flow

### 1. User clicks on map
```
map.on('click') 
  → handleMapClick(lat, lon)
  → loadWeatherData(lat, lon)
  → fetch OpenWeatherMap API
  → displayWeatherInfo(data)
  → loadForecastData(lat, lon)
  → fetch Forecast API
  → displayHourlyForecast(data)
  → displayWeeklyForecast(data)
```

### 2. User searches address
```
searchInput.addEventListener('input')
  → searchAddress(query)
  → fetch Nominatim API
  → displaySearchResults(results)
  → selectSearchResult(lat, lon)
  → centerMapOnLocation(lat, lon)
  → loadWeatherData(lat, lon)
```

### 3. User toggles layer
```
layerCheckbox.addEventListener('change')
  → toggleWeatherLayer(name, enabled)
  → map.addLayer() or map.removeLayer()
```

## 🔄 API Rate Limits

| API | Free Tier | Limit |
|-----|-----------|-------|
| OpenWeatherMap | 1000 calls/day | ~1 per 3 seconds |
| Nominatim | Unlimited | 1 per second |
| Leaflet | Unlimited | No limit |

## 🎯 Example Requests

### Get weather for Hanoi
```bash
curl "https://api.openweathermap.org/data/2.5/weather?lat=21.0285&lon=105.8542&appid=YOUR_API_KEY&units=metric"
```

### Get forecast for Hanoi
```bash
curl "https://api.openweathermap.org/data/2.5/forecast?lat=21.0285&lon=105.8542&appid=YOUR_API_KEY&units=metric"
```

### Search address
```bash
curl "https://nominatim.openstreetmap.org/search?q=Hanoi&format=json&limit=5"
```

## 🚀 Performance Optimization

### Caching
```javascript
// Cache weather data for 30 minutes
const cache = {
    data: null,
    timestamp: null,
    maxAge: 30 * 60 * 1000 // 30 minutes
};

function getWeatherData(lat, lon) {
    if (cache.data && Date.now() - cache.timestamp < cache.maxAge) {
        return Promise.resolve(cache.data);
    }
    // Fetch from API
}
```

### Lazy Loading
```javascript
// Load forecast only when tab is clicked
tabBtn.addEventListener('click', () => {
    if (!forecastLoaded) {
        loadForecastData();
        forecastLoaded = true;
    }
});
```

### Throttling Search
```javascript
// Throttle search to 1 request per 300ms
let searchTimeout;
searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        searchAddress(e.target.value);
    }, 300);
});
```

## 🐛 Error Handling

```javascript
// Network error
fetch(url)
    .then(r => r.json())
    .catch(error => {
        console.error('API Error:', error);
        // Fallback to demo data or retry
        return getDemoData();
    });

// Geolocation denied
navigator.geolocation.getCurrentPosition(
    success,
    error => {
        console.warn('Geolocation denied:', error.message);
        // Fallback to default location
        loadDefaultLocation();
    }
);
```

## 🔗 Related Resources

- [OpenWeatherMap API Docs](https://openweathermap.org/api)
- [Nominatim Docs](https://nominatim.org/release-docs)
- [Leaflet Documentation](https://leafletjs.com)
- [Chart.js Documentation](https://www.chartjs.org)
- [MDN Web Docs](https://developer.mozilla.org)

---

**Last Updated**: February 2026
