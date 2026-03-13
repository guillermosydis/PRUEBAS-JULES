package com.company.weather.controller;

import com.company.weather.dto.WeatherDTO;
import com.company.weather.service.WeatherService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/weather")
public class WeatherController {

    private final WeatherService weatherService;

    public WeatherController(WeatherService weatherService) {
        this.weatherService = weatherService;
    }

    @GetMapping("/latest")
    public WeatherDTO getLatest() {
        return weatherService.getLatestWeather();
    }

    @GetMapping(value = "/stream", produces = "text/event-stream")
    public org.springframework.web.servlet.mvc.method.annotation.SseEmitter streamWeather() {
        org.springframework.web.servlet.mvc.method.annotation.SseEmitter emitter = new org.springframework.web.servlet.mvc.method.annotation.SseEmitter();
        // Simulación básica de envío de datos cada 5 segundos
        new Thread(() -> {
            try {
                for (int i = 0; i < 10; i++) {
                    emitter.send(weatherService.getLatestWeather());
                    Thread.sleep(5000);
                }
                emitter.complete();
            } catch (Exception e) {
                emitter.completeWithError(e);
            }
        }).start();
        return emitter;
    }
}
