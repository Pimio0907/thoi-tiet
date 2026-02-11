# 🗺️ Google Maps Geolocation Setup Guide

## 📍 Cập nhật Định vị

Ứng dụng bây giờ hỗ trợ **định vị theo thời gian thực** với các chiến lược dự phòng:

```
Chiến lược 1: Google Maps Geolocation API ⭐ (Chính xác nhất)
   ↓ (nếu không cấu hình)
Chiến lược 2: HTML5 Geolocation API (Chính xác cao)
   ↓ (nếu bị từ chối)
Chiến lược 3: IP-based Geolocation (Kém chính xác ~5km)
   ↓ (nếu tất cả thất bại)
Vị trí mặc định: Hanoi, Vietnam
```

---

## 🔧 Cấu Hình Google Maps API

### Bước 1: Tạo Google Cloud Project

1. Truy cập: https://console.cloud.google.com
2. Đăng nhập bằng Google Account
3. Tạo Project mới:
   - Click "Select a Project" → "New Project"
   - Name: "Weather App" (hoặc tên tuỳ ý)
   - Click "Create"

### Bước 2: Kích hoạt Geolocation API

1. Đi đến "APIs & Services" → "Library"
2. Tìm kiếm: "Geolocation API"
3. Click vào kết quả đầu tiên
4. Click "Enable"

### Bước 3: Tạo API Key

1. Đi đến "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "API Key"
3. Copy API key được tạo
4. Click "Edit API Key"
5. Cấu hình giới hạn:
   - **API restrictions**: Chọn "Geolocation API"
   - **Application restrictions**: Chọn "HTTP referrers" 
   - Thêm domain của bạn: `*.example.com` hoặc `localhost:3000`

### Bước 4: Thêm API Key vào config.js

Mở `js/config.js`:

```javascript
// Dòng 7 - thay:
GOOGLE_API_KEY: 'YOUR_GOOGLE_API_KEY'

// Thành:
GOOGLE_API_KEY: 'AIzaSyDxxxxxxxxxxxxxxxxxxxxxxxxxxx'

// Dòng 11 - thay:
ENABLE_GOOGLE_API: false

// Thành:
ENABLE_GOOGLE_API: true
```

### Bước 5: Test

1. Reload trình duyệt
2. Nhấn nút 📍 "Vị trí hiện tại"
3. Xem Console (F12) để kiểm tra:
   - `✅ Location via Google Maps API: ...` = Thành công! ✅
   - `⚠️ Google Maps API failed: ...` = Sử dụng fallback

---

## 🚀 Tính Năng Định Vị

### ✨ Theo Dõi Thời Gian Thực

Khi cấu hình `ENABLE_WATCH: true` trong config.js:

```javascript
GEOLOCATION: {
    ENABLE_WATCH: true,      // 🔴 BẬT/TẮT theo dõi thời gian thực
    TIMEOUT: 10000,          // Timeout 10 giây
    HIGH_ACCURACY: true,     // Độ chính xác cao
    ENABLE_GOOGLE_API: true, // Dùng Google API
    USE_IP_GEOLOCATION: true // Fallback to IP
}
```

**Khi theo dõi được bật:**
- 📍 Vị trí tự động cập nhật khi bạn di chuyển
- 🗺️ Bản đồ tự động theo dõi
- 📊 Thời tiết cập nhật tự động
- 🟢/🟡/🔴 Hiển thị độ chính xác

### 📊 Thông Tin Theo Dõi

Khi bật theo dõi, sidebar sẽ hiển thị:

```
📍 Real-time Tracking:
Accuracy: 🟢 ±15m          (xanh: tốt, vàng: ok, đỏ: kém)
Speed: 12.5 km/h           (Tốc độ hiện tại)
Source: google_maps        (Nguồn dữ liệu)
Updated: 14:30:45          (Thời gian cập nhật)
```

---

## 🔍 Các Nguồn Định Vị

| Nguồn | Chính xác | Công nghệ | Yêu cầu |
|-------|----------|-----------|--------|
| **Google Maps** | ±50m | WiFi + Cell Towers + GPS | API Key |
| **HTML5 Native** | ±100m | GPS (nếu có) | User Permission |
| **IP-based** | ±5km | IP database | None |
| **Default** | - | Hardcoded | None |

---

## 📱 Quyền Truy Cập (Permissions)

Lần đầu sử dụng, trình duyệt sẽ yêu cầu:

```
🔐 "Weather Map muốn truy cập vị trí của bạn"
   [Allow]  [Block]
```

**Chọn "Allow" để bật định vị**

---

## 🐛 Troubleshooting

### ❌ "Google Maps API failed"

**Nguyên nhân:**
- API key chưa được cấu hình
- API key sai
- Geolocation API chưa được kích hoạt
- CORS/referrer không khớp

**Cách sửa:**
1. Kiểm tra console (F12) → Network tab
2. Đảm bảo `ENABLE_GOOGLE_API: true` trong config.js
3. Kiểm tra Google Cloud Console:
   - Geolocation API đã enable?
   - API key là dạng `AIzaSy...`?
   - HTTP referrers có chứa domain của bạn?

### ❌ "Geolocation permission denied"

**Nguyên nhân:**
- User từ chối quyền
- Browser không hỗ trợ
- HTTPS chưa được kích hoạt

**Cách sửa:**
1. Cho phép truy cập:
   - Chrome: 🔒 icon → "Not allowed" → "Always allow"
2. Thử HTTPS thay vì HTTP
3. Xoá site data và thử lại

### ❌ "Tracking stopped / not working"

**Nguyên nhân:**
- GPS tắt trên thiết bị
- Location Services bị vô hiệu
- Browser background activity bị chặn

**Cách sửa:**
1. Bật GPS/Location Services trên thiết bị
2. Cho phép app background activity
3. Check `console.log` để thấy error

---

## 💡 Advanced Configuration

### Tắt/Bật Theo Dõi Thời Gian Thực

Trong Console (F12):

```javascript
// Bật theo dõi
startLocationWatching()

// Tắt theo dõi
stopLocationWatching()

// Kiểm tra trạng thái
isTrackingActive()  // true/false

// Cập nhật vị trí ngay lập tức
forceLocationUpdate()
```

### Thay Đổi Độ Chính Xác

```javascript
// config.js
GEOLOCATION: {
    HIGH_ACCURACY: true,  // 🟢 Chính xác (dùng pin)
    HIGH_ACCURACY: false  // 🟡 Tiết kiệm pin
}
```

### Thay Đổi Thời Gian Chờ

```javascript
GEOLOCATION: {
    TIMEOUT: 5000   // 5 giây (nhanh hơn)
    TIMEOUT: 30000  // 30 giây (chờ lâu hơn)
}
```

---

## 📊 API Costs (Google Maps)

| Tính năng | Miễn phí | Trả phí |
|-----------|----------|--------|
| Geolocation API | 0-200 requests/tháng | $5 sau 200 |
| Maps JS API | 0-25,000 loads/tháng | $7 sau 25,000 |
| **Tổng** | **Miễn phí 200 requests/tháng** | - |

👉 **Đủ cho hầu hết ứng dụng cá nhân!**

---

## 🔒 Bảo Mật

### ⚠️ Bảo Vệ API Key

**❌ KHÔNG:**
```javascript
GOOGLE_API_KEY: 'AIzaSyDxxxxxxxxxxxxxxxxxxxxxxxxxxx'  // Công khai!
```

**✅ LÀM:**
1. Thêm vào `.gitignore`:
   ```
   js/config.js
   .env
   ```

2. Hoặc dùng environment variables:
   ```javascript
   GOOGLE_API_KEY: process.env.GOOGLE_API_KEY
   ```

3. Hoặc dùng backend proxy

---

## 🌐 Deployment

### Vercel/Netlify

Thêm environment variable:

```
VITE_GOOGLE_API_KEY = AIzaSyDxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

Update `js/config.js`:

```javascript
GOOGLE_API_KEY: process.env.VITE_GOOGLE_API_KEY || 'YOUR_GOOGLE_API_KEY'
```

---

## 📚 Thêm Thông Tin

- [Google Geolocation API Docs](https://developers.google.com/maps/documentation/geolocation)
- [HTML5 Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API)
- [IP Geolocation API](https://ipapi.co/)

---

## ✅ Checklist

- [ ] Tạo Google Cloud Project
- [ ] Kích hoạt Geolocation API
- [ ] Tạo API Key
- [ ] Thêm API key vào `js/config.js`
- [ ] Set `ENABLE_GOOGLE_API: true`
- [ ] Test trong Console (F12)
- [ ] Kiểm tra tracking trong sidebar

---

**Done! 🎉 Định vị thời gian thực đã hoạt động!**
