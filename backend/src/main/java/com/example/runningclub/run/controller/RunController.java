package com.example.runningclub.run.controller;

import com.example.runningclub.run.dto.RunDto;
import com.example.runningclub.run.dto.RunRequest;
import com.example.runningclub.run.service.RunService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ProblemDetail;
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
@RequestMapping(path = "/api/runs", produces = MediaType.APPLICATION_JSON_VALUE)
@RequiredArgsConstructor
@Tag(name = "Runs", description = "Manage the runs of the club")
public class RunController {

    private final RunService runService;

    @Operation(summary = "List all runs, sorted by start time")
    @ApiResponse(responseCode = "200", description = "List of runs")
    @GetMapping
    public List<RunDto> getRuns() {
        return runService.getRuns();
    }

    @Operation(summary = "Get a run by id")
    @ApiResponse(responseCode = "200", description = "Run found")
    @ApiResponse(responseCode = "404", description = "Run not found", content = @Content(
            mediaType = MediaType.APPLICATION_PROBLEM_JSON_VALUE,
            schema = @Schema(implementation = ProblemDetail.class)))
    @GetMapping("/{id}")
    public RunDto getRun(@PathVariable UUID id) {
        return runService.getRun(id);
    }

    @Operation(summary = "Create a run")
    @ApiResponse(responseCode = "201", description = "Run created")
    @ApiResponse(responseCode = "400", description = "Invalid request", content = @Content(
            mediaType = MediaType.APPLICATION_PROBLEM_JSON_VALUE,
            schema = @Schema(implementation = ProblemDetail.class)))
    @PostMapping
    public ResponseEntity<RunDto> createRun(@Valid @RequestBody RunRequest request) {
        RunDto run = runService.createRun(request);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(run.id())
                .toUri();
        return ResponseEntity.created(location).body(run);
    }

    @Operation(summary = "Replace all the fields of a run")
    @ApiResponse(responseCode = "200", description = "Run updated")
    @ApiResponse(responseCode = "400", description = "Invalid request", content = @Content(
            mediaType = MediaType.APPLICATION_PROBLEM_JSON_VALUE,
            schema = @Schema(implementation = ProblemDetail.class)))
    @ApiResponse(responseCode = "404", description = "Run not found", content = @Content(
            mediaType = MediaType.APPLICATION_PROBLEM_JSON_VALUE,
            schema = @Schema(implementation = ProblemDetail.class)))
    @PutMapping("/{id}")
    public RunDto updateRun(@PathVariable UUID id, @Valid @RequestBody RunRequest request) {
        return runService.updateRun(id, request);
    }

    @Operation(summary = "Delete a run")
    @ApiResponse(responseCode = "204", description = "Run deleted")
    @ApiResponse(responseCode = "404", description = "Run not found", content = @Content(
            mediaType = MediaType.APPLICATION_PROBLEM_JSON_VALUE,
            schema = @Schema(implementation = ProblemDetail.class)))
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteRun(@PathVariable UUID id) {
        runService.deleteRun(id);
    }
}
