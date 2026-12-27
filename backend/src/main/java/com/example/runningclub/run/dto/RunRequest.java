package com.example.runningclub.run.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.Instant;

@Schema(description = "Data used to create or replace a run")
public record RunRequest(
        @Schema(description = "Name of the run", example = "Sunday long run")
        @NotBlank
        @Size(max = 150)
        String title,

        @Schema(description = "Start date and time, with its UTC offset", example = "2027-01-10T09:00:00+01:00")
        @NotNull
        Instant startTime,

        @Schema(description = "Meeting point", example = "Central Park, main entrance")
        @NotBlank
        @Size(max = 255)
        String location,

        @Schema(description = "Distance in kilometers, up to 999.99 with at most 2 decimals", example = "10.5")
        @NotNull
        @Positive
        @Digits(integer = 3, fraction = 2)
        BigDecimal distanceKm,

        @Schema(description = "Maximum number of participants", example = "20")
        @NotNull
        @Positive
        Integer maxParticipants
) {
}
