package com.example.runningclub.run.event;

import com.example.runningclub.config.RabbitMqConfig;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.AmqpException;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;
import org.springframework.transaction.event.TransactionPhase;
import org.springframework.transaction.event.TransactionalEventListener;

@Slf4j
@Component
@RequiredArgsConstructor
public class RunEventPublisher {

    private final RabbitTemplate rabbitTemplate;

    @TransactionalEventListener(
            phase = TransactionPhase.AFTER_COMMIT
    )
    public void publish(RunChangedEvent event) {

        try {
            rabbitTemplate.convertAndSend(
                    RabbitMqConfig.RUN_EXCHANGE,
                    event.type().getRoutingKey(),
                    event
            );

            log.info(
                    "Run event sent: eventId={}, type={}, runId={}",
                    event.eventId(),
                    event.type(),
                    event.runId()
            );

        } catch (AmqpException exception) {
            log.error(
                    "Failed to publish run event: {}",
                    event.eventId(),
                    exception
            );
        }
    }
}