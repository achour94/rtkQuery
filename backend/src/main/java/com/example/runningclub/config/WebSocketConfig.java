package com.example.runningclub.config;

import com.example.runningclub.run.notification.RunNotificationHandler;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.WebSocketConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketHandlerRegistry;

@Configuration
@EnableWebSocket
@RequiredArgsConstructor
public class WebSocketConfig implements WebSocketConfigurer {

    private final RunNotificationHandler runNotificationHandler;

    @Override
    public void registerWebSocketHandlers(
            WebSocketHandlerRegistry registry) {

        registry.addHandler(
                runNotificationHandler,
                "/ws/runs"
        ).setAllowedOrigins(
                "http://localhost:5173",
                "http://127.0.0.1:5173"
        );
    }
}