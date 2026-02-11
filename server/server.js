/**
 * Backend Server for Weather App
 * Proxy API calls to hide API keys and handle CORS
 * 
 * Installation:
 * npm init -y
 * npm install express cors dotenv node-fetch@2
 * 
 * Usage:
 * node server.js
 * or: npm start (if "start" script is configured in package.json)
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.OPENWEATHER_API_KEY;

// Middleware
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Routes
/**
 * GET /api/weather?lat=x&lon=y
 * Proxy OpenWeatherMap API
 */
app.get('/api/weather', async (req, res) => {
    try {
        const { lat, lon } = req.query;
        
        if (!lat || !lon) {
            return res.status(400).json({ error: 'Missing lat/lon parameters' });
        }
        
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);
        const data = await response.json();
        
        res.json(data);
    } catch (error) {
        console.error('Weather API Error:', error);
        res.status(500).json({ error: 'Failed to fetch weather data' });
    }
});

/**
 * GET /api/forecast?lat=x&lon=y
 * Proxy OpenWeatherMap Forecast API
 */
app.get('/api/forecast', async (req, res) => {
    try {
        const { lat, lon } = req.query;
        
        if (!lat || !lon) {
            return res.status(400).json({ error: 'Missing lat/lon parameters' });
        }
        
        const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);
        const data = await response.json();
        
        res.json(data);
    } catch (error) {
        console.error('Forecast API Error:', error);
        res.status(500).json({ error: 'Failed to fetch forecast data' });
    }
});

/**
 * GET /api/search?q=query
 * Proxy Nominatim API
 */
app.get('/api/search', async (req, res) => {
    try {
        const { q } = req.query;
        
        if (!q) {
            return res.status(400).json({ error: 'Missing search query' });
        }
        
        const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=json&limit=5`;
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'WeatherApp'
            }
        });
        const data = await response.json();
        
        res.json(data);
    } catch (error) {
        console.error('Search API Error:', error);
        res.status(500).json({ error: 'Failed to search location' });
    }
});

/**
 * GET /api/health
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Error handling
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Not found' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Weather App Server running on http://localhost:${PORT}`);
    console.log(`📚 API Documentation:`);
    console.log(`   GET /api/weather?lat=x&lon=y`);
    console.log(`   GET /api/forecast?lat=x&lon=y`);
    console.log(`   GET /api/search?q=query`);
    console.log(`   GET /api/health`);
});
