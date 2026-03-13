import { useState, useEffect } from 'react';

export interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  uvIndex: number;
  description: string;
  icon: string;
  timestamp: string;
  locationName?: string;
}

export const useRealTimeWeather = (pollingInterval = 10000, lat = 40.4168, lon = -3.7038) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Usando Open-Meteo (API Gratuita sin Key)
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,uv_index&timezone=auto`
        );
        
        if (!response.ok) throw new Error("API error");
        const data = await response.json();
        
        const current = data.current;
        const mappedData: WeatherData = {
          temperature: current.temperature_2m,
          humidity: current.relative_humidity_2m,
          windSpeed: current.wind_speed_10m,
          uvIndex: Math.round(current.uv_index || 0),
          description: current.temperature_2m > 20 ? "Despejado" : "Fresco",
          icon: "sunny",
          timestamp: current.time,
        };
        
        setWeather(mappedData);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching real weather:", err);
        setError("Error cargando el clima real");
        setLoading(false);
      }
    };

    fetchWeather();
    const interval = setInterval(fetchWeather, pollingInterval);
    
    return () => clearInterval(interval);
  }, [pollingInterval, lat, lon]);

  return { weather, loading, error };
};
