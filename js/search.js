// Address search functionality using Nominatim (OpenStreetMap)
let searchTimeout;

function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    searchInput.addEventListener('input', function(e) {
        clearTimeout(searchTimeout);
        const query = e.target.value.trim();
        
        if (query.length < 3) {
            searchResults.classList.remove('active');
            return;
        }
        
        searchTimeout = setTimeout(() => {
            searchAddress(query);
        }, 300);
    });
    
    // Close results when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.search-box')) {
            searchResults.classList.remove('active');
        }
    });
}

function searchAddress(query) {
    const searchResults = document.getElementById('searchResults');
    searchResults.innerHTML = '<div style="padding: 10px; text-align: center;"><i class="fas fa-spinner loading"></i> Đang tìm kiếm...</div>';
    searchResults.classList.add('active');
    
    // Use Nominatim (OpenStreetMap) - free service
    const url = `${CONFIG.NOMINATIM_BASE_URL}/search?q=${encodeURIComponent(query)}&format=json&limit=5`;
    
    fetch(url, {
        headers: {
            'User-Agent': 'WeatherApp'
        }
    })
        .then(response => response.json())
        .then(results => {
            displaySearchResults(results);
        })
        .catch(error => {
            console.error('❌ Search error:', error);
            searchResults.innerHTML = '<div style="padding: 10px; color: red;">Lỗi tìm kiếm</div>';
        });
}

function displaySearchResults(results) {
    const searchResults = document.getElementById('searchResults');
    
    if (!results || results.length === 0) {
        searchResults.innerHTML = '<div style="padding: 10px; color: gray;">Không tìm thấy kết quả</div>';
        return;
    }
    
    const html = results.map(result => `
        <div class="result-item" onclick="selectSearchResult('${result.lat}', '${result.lon}', '${result.display_name}')">
            <div style="font-weight: 600;">${result.name || result.display_name.split(',')[0]}</div>
            <div style="font-size: 12px; color: var(--text-light);">${result.display_name.split(',').slice(1, 3).join(',').trim()}</div>
        </div>
    `).join('');
    
    searchResults.innerHTML = html;
}

function selectSearchResult(lat, lon, displayName) {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    // Update search input
    searchInput.value = displayName.split(',')[0];
    searchResults.classList.remove('active');
    
    // Center map and load weather
    centerMapOnLocation(parseFloat(lat), parseFloat(lon), 10);
    
    console.log(`✅ Selected: ${displayName} (${lat}, ${lon})`);
}

// Initialize search on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeSearch();
});
