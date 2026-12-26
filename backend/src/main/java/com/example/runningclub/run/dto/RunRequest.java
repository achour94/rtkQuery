package com.example.runningclub.run.dto;

import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.Instant;

public record RunRequest(
        @NotBlank
        @Size(max = 150)
        String title,

        @NotNull
        Instant startTime,

        @NotBlank
        @Size(max = 255)
        String location,

        @NotNull
        @Positive
        @Digits(integer = 3, fraction = 2)
        BigDecimal distanceKm,

        @NotNull
        @Positive
        Integer maxParticipants
) {
}
