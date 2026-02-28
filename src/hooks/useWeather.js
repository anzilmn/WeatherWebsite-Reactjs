import { useState } from 'react';
import axios from 'axios';

const API_KEY = 'd858cde338f34fb9ae4201157262602'; 

export const useWeather = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (query) => {
    if (!query) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${query}&days=7&aqi=yes`
      );
      setData(res.data);
    } catch (err) {
      console.error("Weather fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, fetchWeather };
};