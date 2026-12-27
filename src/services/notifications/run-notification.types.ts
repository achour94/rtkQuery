export type RunEventType = "RUN_CREATED" | "RUN_UPDATED" | "RUN_DELETED";

export interface RunChangedEvent {
  eventId: string;
  runId: string;
  type: RunEventType;
  occurredAt: string;
}

export function isRunChangedEvent(value: unknown): value is RunChangedEvent {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const event = value as Record<string, unknown>;

  return (
    typeof event.eventId === "string" &&
    typeof event.runId === "string" &&
    typeof event.occurredAt === "string" &&
    (event.type === "RUN_CREATED" ||
      event.type === "RUN_UPDATED" ||
      event.type === "RUN_DELETED")
  );
}
