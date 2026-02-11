// Forecast data and chart handling
let forecastChart = null;

function loadForecastData(lat, lon) {
    const apiKey = CONFIG.OPENWEATHER_API_KEY;
    
    if (apiKey === 'YOUR_OPENWEATHER_API_KEY') {
        // Demo mode - generate mock forecast
        displayMockForecast(lat, lon);
        return;
    }
    
    // Real API call to get 5-day forecast (free tier)
    const url = `${CONFIG.OPENWEATHER_BASE_URL}/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    
    fetch(url)
        .then(response => response.json())
        .then(data => {
            displayHourlyForecast(data.list.slice(0, 8)); // Next 24 hours (3-hour intervals)
            displayWeeklyForecast(data.list); // 5-day forecast
        })
        .catch(error => {
            console.error('❌ Error fetching forecast:', error);
            displayMockForecast(lat, lon);
        });
}

function displayHourlyForecast(hourlyData) {
    if (!forecastChart) {
        const ctx = document.getElementById('hourlyChart')?.getContext('2d');
        if (!ctx) return;
    }
    
    // Prepare data for chart
    const times = hourlyData.map((item, idx) => {
        const date = new Date(item.dt * 1000);
        return date.getHours() + 'h';
    });
    
    const temps = hourlyData.map(item => Math.round(item.main.temp));
    const rainProb = hourlyData.map(item => item.clouds?.all || 0);
    
    // Create chart
    const ctx = document.getElementById('hourlyChart')?.getContext('2d');
    if (!ctx) return;
    
    if (forecastChart) {
        forecastChart.destroy();
    }
    
    forecastChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: times,
            datasets: [
                {
                    label: '🌡️ Nhiệt độ (°C)',
                    data: temps,
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    tension: 0.4,
                    fill: true,
                    yAxisID: 'y'
                },
                {
                    label: '☁️ Mây (%)',
                    data: rainProb,
                    borderColor: '#0ea5e9',
                    backgroundColor: 'rgba(14, 165, 233, 0.1)',
                    tension: 0.4,
                    fill: true,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Nhiệt độ (°C)'
                    },
                    min: Math.min(...temps) - 5,
                    max: Math.max(...temps) + 5
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Mây (%)'
                    },
                    min: 0,
                    max: 100
                }
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            }
        }
    });
}

function displayWeeklyForecast(forecastList) {
    // Group forecast by day
    const dailyForecasts = {};
    
    forecastList.forEach(item => {
        const date = new Date(item.dt * 1000);
        const dayKey = date.toLocaleDateString('vi-VN', { weekday: 'short', month: 'numeric', day: 'numeric' });
        
        if (!dailyForecasts[dayKey]) {
            dailyForecasts[dayKey] = {
                temps: [],
                rain: [],
                weather: item.weather[0],
                description: item.weather[0].description
            };
        }
        
        dailyForecasts[dayKey].temps.push(item.main.temp);
        dailyForecasts[dayKey].rain.push(item.rain?.['3h'] || 0);
    });
    
    // Generate HTML
    const weeklyHtml = Object.entries(dailyForecasts).slice(0, 7).map(([day, data]) => {
        const maxTemp = Math.max(...data.temps);
        const minTemp = Math.min(...data.temps);
        const rainTotal = data.rain.reduce((a, b) => a + b, 0);
        const icon = getWeatherIcon(data.weather.icon);
        
        return `
            <div class="forecast-item">
                <div class="forecast-item-day">${day}</div>
                <div class="forecast-item-icon">${icon}</div>
                <div class="forecast-item-temps">
                    <span class="forecast-item-max">${Math.round(maxTemp)}°</span>
                    <span class="forecast-item-min">${Math.round(minTemp)}°</span>
                </div>
                <div class="forecast-item-rain">${rainTotal.toFixed(1)}mm</div>
            </div>
        `;
    }).join('');
    
    document.getElementById('weeklyList').innerHTML = weeklyHtml;
}

function displayMockForecast(lat, lon) {
    // Mock hourly forecast
    const mockHourly = [];
    const now = new Date();
    
    for (let i = 0; i < 8; i++) {
        const time = new Date(now.getTime() + i * 3 * 3600000);
        mockHourly.push({
            dt: Math.floor(time.getTime() / 1000),
            main: {
                temp: 25 + Math.random() * 8 - 4
            },
            clouds: {
                all: Math.floor(Math.random() * 100)
            }
        });
    }
    
    displayHourlyForecast(mockHourly);
    
    // Mock weekly forecast
    const mockWeekly = [];
    for (let i = 0; i < 35; i++) {
        const time = new Date(now.getTime() + i * 8 * 3600000);
        mockWeekly.push({
            dt: Math.floor(time.getTime() / 1000),
            main: {
                temp: 25 + Math.random() * 8 - 4
            },
            rain: {
                '3h': Math.random() * 10
            },
            weather: [{
                icon: ['01d', '02d', '03d', '04d', '09d', '10d'][Math.floor(Math.random() * 6)],
                description: ['Clear', 'Partly cloudy', 'Cloudy', 'Rainy'][Math.floor(Math.random() * 4)]
            }]
        });
    }
    
    displayWeeklyForecast(mockWeekly);
}

// Tab switching
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const tabName = this.dataset.tab;
        
        // Remove active class from all buttons and contents
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        this.classList.add('active');
        document.getElementById(tabName + 'Forecast').classList.add('active');
        
        // Redraw chart when hourly tab is activated
        if (tabName === 'hourly' && forecastChart) {
            setTimeout(() => {
                forecastChart.resize();
            }, 100);
        }
    });
});
