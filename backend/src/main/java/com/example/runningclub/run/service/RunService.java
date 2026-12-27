package com.example.runningclub.run.service;

import com.example.runningclub.run.dto.RunDto;
import com.example.runningclub.run.dto.RunRequest;
import com.example.runningclub.run.entity.RunEntity;
import com.example.runningclub.run.event.RunChangedEvent;
import com.example.runningclub.run.event.RunEventType;
import com.example.runningclub.run.exception.RunNotFoundException;
import com.example.runningclub.run.mapper.RunMapper;
import com.example.runningclub.run.repository.RunRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class RunService {

    private final RunRepository runRepository;
    private final RunMapper runMapper;
    private final ApplicationEventPublisher eventPublisher;

    public List<RunDto> getRuns() {
        return runRepository.findAll(Sort.by("startTime")).stream()
                .map(runMapper::toDto)
                .toList();
    }

    public RunDto getRun(UUID id) {
        return runMapper.toDto(findRunOrThrow(id));
    }

    @Transactional
    public RunDto createRun(RunRequest request) {
        RunEntity run = runRepository.save(runMapper.toEntity(request));
        eventPublisher.publishEvent(
                RunChangedEvent.of(run.getId(), RunEventType.RUN_CREATED)
        );
        return runMapper.toDto(run);
    }

    @Transactional
    public RunDto updateRun(UUID id, RunRequest request) {
        RunEntity run = findRunOrThrow(id);
        // No save() needed: Hibernate writes the changes when the transaction commits.
        runMapper.updateEntity(run, request);
        eventPublisher.publishEvent(
                RunChangedEvent.of(run.getId(), RunEventType.RUN_UPDATED)
        );
        return runMapper.toDto(run);
    }

    @Transactional
    public void deleteRun(UUID id) {
        runRepository.delete(findRunOrThrow(id));
        eventPublisher.publishEvent(
                RunChangedEvent.of(id, RunEventType.RUN_DELETED)
        );
    }

    private RunEntity findRunOrThrow(UUID id) {
        return runRepository.findById(id)
                .orElseThrow(() -> new RunNotFoundException(id));
    }
}
