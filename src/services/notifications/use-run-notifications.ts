import { useEffect, useEffectEvent } from "react";

import {
  isRunChangedEvent,
  type RunChangedEvent,
} from "./run-notification.types.ts";

interface RunNotificationOptions {
  onEvent: (event: RunChangedEvent) => void;
  onConnected?: () => void;
}

export function useRunNotifications({
  onEvent,
  onConnected,
}: RunNotificationOptions) {
  const handleEvent = useEffectEvent(onEvent);

  const handleConnected = useEffectEvent(() => {
    onConnected?.();
  });

  useEffect(() => {
    let socket: WebSocket | undefined;
    let retryTimer: number | undefined;
    let retryAttempts = 0;
    let disposed = false;

    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";

    const url = `${protocol}//${window.location.host}/ws/runs`;

    function connect() {
      if (disposed) return;

      const connection = new WebSocket(url);

      socket = connection;

      connection.onopen = () => {
        if (disposed) return;

        retryAttempts = 0;

        console.info("Run WebSocket connected");

        handleConnected();
      };

      connection.onmessage = (message) => {
        if (disposed) return;

        let value: unknown;

        try {
          value = JSON.parse(message.data);
        } catch {
          console.warn("Invalid WebSocket JSON");
          return;
        }

        if (isRunChangedEvent(value)) {
          handleEvent(value);
        } else {
          console.warn("Unknown WebSocket notification", value);
        }
      };

      connection.onerror = (error) => {
        if (!disposed) {
          console.warn("Run WebSocket error", error);
        }
      };

      connection.onclose = () => {
        if (disposed) return;

        socket = undefined;

        const delay = Math.min(1000 * 2 ** retryAttempts, 30_000);

        retryAttempts = Math.min(retryAttempts + 1, 5);

        console.info(`Reconnecting WebSocket in ${delay} ms`);

        retryTimer = window.setTimeout(connect, delay);
      };
    }

    connect();

    return () => {
      disposed = true;

      window.clearTimeout(retryTimer);

      socket?.close(1000, "Component unmounted");
    };
  }, []);
}
