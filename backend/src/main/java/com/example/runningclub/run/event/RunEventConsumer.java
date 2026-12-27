package com.example.runningclub.run.event;

import com.example.runningclub.config.RabbitMqConfig;
import com.example.runningclub.run.notification.RunNotificationHandler;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class RunEventConsumer {

    public final RunNotificationHandler runNotificationHandler;

    @RabbitListener(
            queues = RabbitMqConfig.RUN_NOTIFICATION_QUEUE
    )
    public void consume(RunChangedEvent event) {
        log.info(
                "Run event received: eventId={}, type={}, runId={}",
                event.eventId(),
                event.type(),
                event.runId()
        );

        runNotificationHandler.broadcast(event);
    }
}