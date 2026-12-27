package com.example.runningclub.run.event;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum RunEventType {

    RUN_CREATED("run.created"),
    RUN_UPDATED("run.updated"),
    RUN_DELETED("run.deleted");

    private final String routingKey;
}
