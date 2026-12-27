package com.example.runningclub.run.dto;

import io.swagger.v3.oas.annotations.media.Schema;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

import static io.swagger.v3.oas.annotations.media.Schema.RequiredMode.REQUIRED;

@Schema(description = "A run organized by the club")
public record RunDto(
        @Schema(description = "Generated identifier", example = "b40e4a93-f41d-4d19-a42f-cb2c81311e1c", requiredMode = REQUIRED)
        UUID id,

        @Schema(description = "Name of the run", example = "Sunday long run", requiredMode = REQUIRED)
        String title,

        @Schema(description = "Start date and time, in UTC", example = "2027-01-10T08:00:00Z", requiredMode = REQUIRED)
        Instant startTime,

        @Schema(description = "Meeting point", example = "Central Park, main entrance", requiredMode = REQUIRED)
        String location,

        @Schema(description = "Distance in kilometers", example = "10.5", requiredMode = REQUIRED)
        BigDecimal distanceKm,

        @Schema(description = "Maximum number of participants", example = "20", requiredMode = REQUIRED)
        Integer maxParticipants
) {
}
