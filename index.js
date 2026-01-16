#!/usr/bin/env node

const axios = require('axios');

const API_KEY = process.env.OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

if (!API_KEY) {
  console.error('Please set the OPENWEATHER_API_KEY environment variable.');
  process.exit(1);
}

const city = process.argv[2];

if (!city) {
  console.error('Usage: node index.js <city>');
  process.exit(1);
}

async function getWeather(city) {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric'
      }
    });

    const data = response.data;
    console.log(`Weather in ${data.name}, ${data.sys.country}:`);
    console.log(`Temperature: ${data.main.temp}°C`);
    console.log(`Feels like: ${data.main.feels_like}°C`);
    console.log(`Description: ${data.weather[0].description}`);
    console.log(`Humidity: ${data.main.humidity}%`);
    console.log(`Wind speed: ${data.wind.speed} m/s`);
  } catch (error) {
    console.error('Error fetching weather data:', error.response ? error.response.data.message : error.message);
  }
}

getWeather(city);
