package com.example.runningclub.run.controller;

import com.example.runningclub.run.dto.RunDto;
import com.example.runningclub.run.dto.RunRequest;
import com.example.runningclub.run.service.RunService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/runs")
@RequiredArgsConstructor
public class RunController {

    private final RunService runService;

    @GetMapping
    public List<RunDto> getRuns() {
        return runService.getRuns();
    }

    @GetMapping("/{id}")
    public RunDto getRun(@PathVariable UUID id) {
        return runService.getRun(id);
    }

    @PostMapping
    public ResponseEntity<RunDto> createRun(@Valid @RequestBody RunRequest request) {
        RunDto run = runService.createRun(request);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(run.id())
                .toUri();
        return ResponseEntity.created(location).body(run);
    }

    @PutMapping("/{id}")
    public RunDto updateRun(@PathVariable UUID id, @Valid @RequestBody RunRequest request) {
        return runService.updateRun(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteRun(@PathVariable UUID id) {
        runService.deleteRun(id);
    }
}
