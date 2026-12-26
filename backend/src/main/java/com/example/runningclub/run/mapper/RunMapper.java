package com.example.runningclub.run.mapper;

import com.example.runningclub.run.dto.RunDto;
import com.example.runningclub.run.dto.RunRequest;
import com.example.runningclub.run.entity.RunEntity;
import org.springframework.stereotype.Component;

@Component
public class RunMapper {

    public RunEntity toEntity(RunRequest request) {
        return RunEntity.builder()
                .title(request.title())
                .startTime(request.startTime())
                .location(request.location())
                .distanceKm(request.distanceKm())
                .maxParticipants(request.maxParticipants())
                .build();
    }

    public void updateEntity(RunEntity entity, RunRequest request) {
        entity.setTitle(request.title());
        entity.setStartTime(request.startTime());
        entity.setLocation(request.location());
        entity.setDistanceKm(request.distanceKm());
        entity.setMaxParticipants(request.maxParticipants());
    }

    public RunDto toDto(RunEntity entity) {
        return new RunDto(
                entity.getId(),
                entity.getTitle(),
                entity.getStartTime(),
                entity.getLocation(),
                entity.getDistanceKm(),
                entity.getMaxParticipants()
        );
    }
}
