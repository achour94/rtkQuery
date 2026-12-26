package com.example.runningclub.run.dto;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

public record RunDto(
        UUID id,
        String title,
        Instant startTime,
        String location,
        BigDecimal distanceKm,
        Integer maxParticipants
) {
}
