# 🌍 Weather Map - Ứng dụng Dự báo Thời tiết Kiểu Windy

Một ứng dụng web hiển thị thời tiết realtime trên bản đồ tương tác, tương tự như Windy.com

## ✨ Tính năng chính

✅ **Bản đồ tương tác** - Leaflet.js + OpenStreetMap  
✅ **Click để xem thời tiết** - Hiển thị 10+ chi tiết thời tiết khi click lên bản đồ  
✅ **Layers động** - Mưa, gió, nhiệt độ, mây từ OpenWeatherMap  
✅ **Tìm kiếm địa chỉ** - Tích hợp Nominatim (OpenStreetMap)  
✅ **Dự báo 7 ngày** - Biểu đồ nhiệt độ, mưa, độ ẩm  
✅ **Dự báo theo giờ** - 24h tới với biểu đồ tương tác  
✅ **Vị trí tự động** - Geolocation API  
✅ **Responsive Design** - Hoạt động trên desktop, tablet, mobile  

## 🛠️ Công nghệ sử dụng

### Frontend
- **HTML5 + CSS3 + JavaScript (Vanilla)**
- **Leaflet.js** - Thư viện bản đồ tương tác
- **Chart.js** - Biểu đồ dự báo
- **Font Awesome** - Icons

### APIs
- **OpenWeatherMap** - Dữ liệu thời tiết (free tier)
- **Nominatim** - Tìm kiếm địa chỉ từ OpenStreetMap (miễn phí)
- **Geolocation API** - Vị trí người dùng

## 📁 Cấu trúc thư mục

```
weather/
├── index.html              # HTML chính
├── css/
│   └── style.css          # CSS styling
├── js/
│   ├── config.js          # Cấu hình (API keys)
│   ├── map.js             # Khởi tạo bản đồ
│   ├── weather.js         # Xử lý dữ liệu thời tiết
│   ├── forecast.js        # Dự báo & biểu đồ
│   ├── search.js          # Tìm kiếm địa chỉ
│   └── app.js             # Main application
├── README.md              # Tài liệu này
└── .env (optional)        # Environment variables
```

## 🚀 Hướng dẫn cài đặt & chạy

### 1. Clone hoặc download project

```bash
cd weather-app
```

### 2. Cấu hình API Keys

**A. OpenWeatherMap (bắt buộc để lấy dữ liệu thời tiết thực)**

1. Vào https://openweathermap.org/api
2. Đăng ký tài khoản miễn phí
3. Lấy API key từ dashboard
4. Mở `js/config.js` và thay đổi:
```javascript
OPENWEATHER_API_KEY: 'YOUR_OPENWEATHER_API_KEY' 
```
thành:
```javascript
OPENWEATHER_API_KEY: 'abcd1234efgh5678ijkl9999'
```

**B. Nominatim (Search)**
- Miễn phí, không cần API key ✅
- Được tích hợp sẵn

### 3. Chạy ứng dụng

**Cách 1: Mở trực tiếp file HTML**
```bash
# Mở file index.html bằng trình duyệt
# Hoặc: Double-click vào index.html
```

**Cách 2: Chạy local server (khuyên dùng)**

Nếu bạn có Python:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Nếu bạn có Node.js:
```bash
npx http-server
# Hoặc: npx serve
```

Nếu bạn có VS Code:
- Cài extension "Live Server"
- Right-click vào index.html → "Open with Live Server"

**Cách 3: Deploy lên web (miễn phí)**

Dùng **Vercel, Netlify, hoặc GitHub Pages**:
```bash
# Vercel
npm i -g vercel
vercel

# Netlify
npm i -g netlify-cli
netlify deploy
```

## 💻 Cách sử dụng

1. **Xem thời tiết tại vị trí hiện tại**
   - Click nút 📍 "Location" để lấy vị trí tự động

2. **Click lên bản đồ**
   - Click bất kỳ điểm nào để xem thời tiết chi tiết

3. **Tìm kiếm địa chỉ**
   - Nhập địa chỉ trong ô search
   - Chọn kết quả từ dropdown

4. **Toggle Layers (Layers)**
   - ☑️ Mưa - Bản đồ mưa thời gian thực
   - ☑️ Nhiệt độ - Phân bố nhiệt độ
   - ☑️ Gió - Hướng và tốc độ gió
   - ☑️ Mây - Tỷ lệ che phủ mây

5. **Xem dự báo**
   - Tab "Theo giờ" - Biểu đồ 24h tới
   - Tab "7 ngày" - Dự báo hàng tuần

## 📊 Thông tin thời tiết hiển thị

Khi click lên bản đồ, bạn sẽ thấy:

| Thông tin | Ý nghĩa |
|-----------|---------|
| 🌡️ Cảm giác như | Nhiệt độ cảm nhận thực tế |
| 💧 Độ ẩm | Phần trăm ẩm độ không khí |
| 🔽 Áp suất | Áp suất khí quyển (hPa) |
| 💨 Tốc độ gió | Vận tốc gió (m/s) |
| 🧭 Hướng gió | Hướng gối (N, S, E, W...) |
| ☁️ Mây | Tỷ lệ che phủ mây (%) |
| 🌧️ Mưa | Lượng mưa trong 1 giờ (mm) |
| 👁️ Tầm nhìn | Khoảng cách nhìn thấy (km) |
| ☀️ Chỉ số UV | UV Index (0-11) |

## 🆓 Free Tier Limits

| Service | Free Tier | Link |
|---------|-----------|------|
| OpenWeatherMap | 1,000 calls/day | https://openweathermap.org/api |
| Nominatim (Search) | Unlimited | https://nominatim.org |
| Leaflet | Unlimited | https://leafletjs.com |
| Chart.js | Unlimited | https://www.chartjs.org |

## ⚠️ Lưu ý quan trọng

1. **API Key an toàn**: Không commit API key lên GitHub
   - Dùng `.gitignore` để bảo vệ `js/config.js`
   - Hoặc dùng backend để ẩn API key

2. **CORS Issues**: Nếu gặp lỗi CORS:
   - Dùng backend proxy
   - Hoặc yêu cầu OpenWeatherMap hỗ trợ CORS

3. **Rate Limits**: Nếu vượt free tier:
   - Upgrade lên paid plan
   - Hoặc dùng backend để cache dữ liệu

## 🔧 Tùy chỉnh

### Thay đổi vị trí mặc định

Mở `js/config.js` và sửa:
```javascript
MAP: {
    CENTER: [21.0285, 105.8542], // [latitude, longitude]
    DEFAULT_ZOOM: 6,
}
```

### Thay đổi theme màu

Mở `css/style.css` và sửa `:root`:
```css
:root {
    --primary-color: #1e3a8a;      /* Xanh đậm */
    --secondary-color: #0ea5e9;    /* Xanh nhạt */
    --danger-color: #ef4444;       /* Đỏ */
}
```

### Thêm API thời tiết khác

1. Chọn API: WeatherAPI, Visual Crossing, NOAA...
2. Mở `js/config.js` thêm endpoint mới
3. Cập nhật `loadWeatherData()` trong `js/weather.js`

## 🐛 Debug Mode

Mở Console (F12) để xem logs:
```javascript
console.log('Tất cả logs sẽ hiển thị ở đây')
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+ (3 cột)
- **Tablet**: 768px - 1200px (2 cột)
- **Mobile**: < 768px (1 cột)

## 🚀 Production Deployment

### 1. Backend Proxy (khuyên dùng)

Tạo backend đơn giản để ẩn API key:

```javascript
// server.js (Node.js + Express)
const express = require('express');
const fetch = require('node-fetch');
const app = express();

const API_KEY = process.env.OPENWEATHER_API_KEY;

app.get('/api/weather', async (req, res) => {
    const { lat, lon } = req.query;
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    const data = await response.json();
    res.json(data);
});

app.listen(3000, () => console.log('Server running on port 3000'));
```

### 2. Environment Variables

Tạo file `.env`:
```
OPENWEATHER_API_KEY=your_api_key_here
NOMINATIM_URL=https://nominatim.openstreetmap.org
```

### 3. Docker (Optional)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
EXPOSE 3000
CMD ["node", "server.js"]
```

## 📚 Tài liệu tham khảo

- [Leaflet.js Documentation](https://leafletjs.com)
- [OpenWeatherMap API](https://openweathermap.org/api)
- [Chart.js Documentation](https://www.chartjs.org)
- [Nominatim Documentation](https://nominatim.org/release-docs)
- [MDN Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API)

## 🎯 Roadmap (Tương lai)

- [ ] Integrate Windy API cho layer gió chất lượng cao
- [ ] Cache dữ liệu với Service Workers
- [ ] Dark mode
- [ ] PWA support (offline mode)
- [ ] Alerts & notifications
- [ ] Compare many cities
- [ ] Historical data
- [ ] Social sharing

## 💡 Tips

1. **Performance**: Dùng Web Workers để tính toán nặng
2. **Caching**: Lưu dữ liệu trong localStorage
3. **Analytics**: Thêm Google Analytics để track users
4. **Backup API**: Có 2-3 weather APIs làm backup

## 📝 License

MIT License - Tự do sử dụng, sửa đổi và phân phối

## 👨‍💻 Support

Nếu gặp vấn đề:
1. Kiểm tra Console (F12) xem error message
2. Đảm bảo API key đúng
3. Kiểm tra internet connection
4. Clear browser cache

---

**Made with ❤️ for Weather Enthusiasts**
