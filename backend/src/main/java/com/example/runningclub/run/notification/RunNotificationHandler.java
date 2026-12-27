package com.example.runningclub.run.notification;

import com.example.runningclub.run.event.RunChangedEvent;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.ConcurrentWebSocketSessionDecorator;
import org.springframework.web.socket.handler.TextWebSocketHandler;
import tools.jackson.databind.json.JsonMapper;

import java.io.IOException;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Slf4j
@Component
@RequiredArgsConstructor
public class RunNotificationHandler extends TextWebSocketHandler {

    private final JsonMapper jsonMapper;

    private final Map<String, WebSocketSession> sessions =
            new ConcurrentHashMap<>();

    @Override
    public void afterConnectionEstablished(WebSocketSession session) {

        var decoratedSession = new ConcurrentWebSocketSessionDecorator(
                session,
                10_000,
                64 * 1024
        );

        sessions.put(session.getId(), decoratedSession);

        log.info("WebSocket connected: {}, total sessions={}",
                session.getId(), sessions.size());
    }

    @Override
    public void afterConnectionClosed(
            WebSocketSession session,
            CloseStatus status) {

        sessions.remove(session.getId());

        log.info("WebSocket disconnected: {}, total sessions={}",
                session.getId(), sessions.size());
    }

    @Override
    public void handleTransportError(
            WebSocketSession session,
            Throwable exception) {

        log.warn("WebSocket transport error: {}",
                session.getId(), exception);

        disconnect(
                sessions.getOrDefault(session.getId(), session)
        );
    }

    public void broadcast(RunChangedEvent event) {

        var message = new TextMessage(
                jsonMapper.writeValueAsString(event)
        );

        sessions.values().forEach(session -> {
            try {
                if (session.isOpen()) {
                    session.sendMessage(message);
                } else {
                    sessions.remove(session.getId(), session);
                }
            } catch (IOException | RuntimeException exception) {
                log.warn("Failed to notify session: {}",
                        session.getId(), exception);

                disconnect(session);
            }
        });
    }

    private void disconnect(WebSocketSession session) {
        sessions.remove(session.getId(), session);

        try {
            if (session.isOpen()) {
                session.close(CloseStatus.SERVER_ERROR);
            }
        } catch (IOException | RuntimeException exception) {
            log.debug("Failed to close session: {}",
                    session.getId(), exception);
        }
    }
}