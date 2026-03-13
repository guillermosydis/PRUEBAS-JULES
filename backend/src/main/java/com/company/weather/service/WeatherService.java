package com.company.weather.service;

import com.company.weather.dto.WeatherDTO;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class WeatherService {

    public WeatherDTO getLatestWeather() {
        WeatherDTO dto = new WeatherDTO();
        dto.setTemperature(24.5);
        dto.setWindSpeed(12.0);
        dto.setUvIndex(4);
        dto.setTimestamp(LocalDateTime.now().toString());
        return dto;
    }
}
