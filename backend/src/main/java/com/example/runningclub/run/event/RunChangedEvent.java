package com.example.runningclub.run.event;

import java.time.Instant;
import java.util.UUID;

public record RunChangedEvent(UUID eventId, UUID runId, RunEventType type, Instant occurredAt) {
    public static RunChangedEvent of(UUID runId, RunEventType type) {
        return new RunChangedEvent(UUID.randomUUID(), runId, type, Instant.now());
    }
}
