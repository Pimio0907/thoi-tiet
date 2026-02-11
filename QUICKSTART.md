# 🚀 Quick Start Guide - Weather Map

## 5 Bước để chạy ứng dụng (5 minutes)

### Step 1: Lấy API Key (2 minutes)

1. Vào https://openweathermap.org/api
2. Click "Sign Up" → Tạo tài khoản
3. Xác thực email
4. Copy API Key từ "API keys" tab

### Step 2: Cấu hình API Key (1 minute)

Mở file `js/config.js`:

```javascript
// Dòng 9, thay:
OPENWEATHER_API_KEY: 'YOUR_OPENWEATHER_API_KEY'

// Thành:
OPENWEATHER_API_KEY: 'abcd1234efgh5678ijkl9999'
```

### Step 3: Chạy ứng dụng (1 minute)

**Cách dễ nhất**: Double-click file `index.html`

**Hoặc** mở URL này trong trình duyệt:
```
file:///C:/Users/HieuPimio/Desktop/weather/index.html
```

### Step 4: Thử nghiệm

- Click nút 📍 để lấy vị trị hiện tại
- Click lên bản đồ để xem thời tiết
- Tìm kiếm một thành phố

### Step 5: Tùy chỉnh (Optional)

Mở `js/config.js` để:
- Thay đổi vị trí mặc định
- Thêm API keys khác
- Cấu hình map zoom level

---

## 🔧 Nâng cao: Chạy với Backend Server

Nếu bạn muốn ẩn API key (bảo vệ production):

### Prerequisites
- Node.js & npm (https://nodejs.org)

### Setup

```bash
cd server
npm install
```

### Configure .env

Tạo file `server/.env`:
```
OPENWEATHER_API_KEY=your_key_here
PORT=3000
```

### Run Server

```bash
npm start
# Server sẽ chạy tại http://localhost:3000
```

### Update Frontend

Mở `js/config.js`, thay:
```javascript
OPENWEATHER_BASE_URL: 'https://api.openweathermap.org'
```

Thành:
```javascript
OPENWEATHER_BASE_URL: 'http://localhost:3000/api'
```

---

## 🐛 Troubleshooting

### Q: Map không hiển thị
- **A**: Kiểm tra internet connection
- Mở Console (F12) xem error message

### Q: Thời tiết hiển thị "Unknown" 
- **A**: API key chưa được thiết lập
- Kiểm tra lại bước 2

### Q: Layer (Mưa/Gió) không hiển thị
- **A**: Cần API key hợp lệ
- Hoặc OpenWeatherMap free tier không hỗ trợ

### Q: "CORS Error" khi chạy
- **A**: Dùng backend server (xem Nâng cao)
- Hoặc dùng local server (Python/Node.js)

---

## 📊 Giải thích API Tiers

| Feature | Free | Pro |
|---------|------|-----|
| Current Weather | ✅ 1000/day | ✅ Unlimited |
| Layers (Rain/Temp) | ❌ | ✅ |
| Forecast | ✅ 5 days | ✅ 16 days |
| Historical | ❌ | ✅ |
| Cost | Free | $40-99/month |

**Free tier đủ cho hầu hết trường hợp!**

---

## 🌐 Deploy lên web (miễn phí)

### Vercel (khuyên dùng)

```bash
npm i -g vercel
vercel
```

### Netlify

1. Drag & drop thư mục `weather` vào https://app.netlify.com
2. Done! ✅

### GitHub Pages

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/weather-app
git push -u origin main
```

---

## 📞 Liên hệ & Support

- **Documentation**: Xem [README.md](README.md)
- **OpenWeatherMap Help**: https://openweathermap.org/faq
- **Leaflet Help**: https://leafletjs.com/examples.html

---

## ✅ Checklist

- [ ] Lấy OpenWeatherMap API key
- [ ] Cấu hình API key trong `js/config.js`
- [ ] Mở `index.html` trong trình duyệt
- [ ] Test: Click 📍 button
- [ ] Test: Click lên bản đồ
- [ ] Test: Tìm kiếm địa chỉ

**Hoàn tất!** 🎉

---

Made with ❤️ by Weather Team
