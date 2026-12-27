package com.example.runningclub.config;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.BindingBuilder;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.core.QueueBuilder;
import org.springframework.amqp.core.TopicExchange;
import org.springframework.amqp.support.converter.JacksonJsonMessageConverter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import tools.jackson.databind.json.JsonMapper;

@Configuration
public class RabbitMqConfig {

    public static final String RUN_EXCHANGE =
            "running.events";

    public static final String RUN_NOTIFICATION_QUEUE =
            "run.notifications";

    public static final String RUN_BINDING_KEY =
            "run.#";

    @Bean
    public TopicExchange runExchange() {
        return new TopicExchange(RUN_EXCHANGE);
    }

    @Bean
    public Queue runNotificationQueue() {
        return QueueBuilder
                .durable(RUN_NOTIFICATION_QUEUE)
                .build();
    }

    @Bean
    public Binding runNotificationBinding(
            Queue runNotificationQueue,
            TopicExchange runExchange) {

        return BindingBuilder
                .bind(runNotificationQueue)
                .to(runExchange)
                .with(RUN_BINDING_KEY);
    }

    @Bean
    public JacksonJsonMessageConverter messageConverter(
            JsonMapper jsonMapper) {

        return new JacksonJsonMessageConverter(
                jsonMapper,
                "com.example.runningclub.run.event"
        );
    }
}