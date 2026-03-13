package com.company.weather.dto;

import lombok.Data;

@Data
public class WeatherDTO {
    private Double temperature;
    private Double windSpeed;
    private Integer uvIndex;
    private String timestamp;
}
