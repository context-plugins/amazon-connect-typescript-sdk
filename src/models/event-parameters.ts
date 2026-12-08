import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventParameters = {
  /** The type of event being tracked (e.g., 'click', 'purchase', 'view'). */
  eventType: string;
  /** The minimum value threshold that an event must meet to be considered valid. */
  eventValueThreshold?: number;
  /**
   * The weight of the event type. A higher weight means higher importance of the event type for the
   * created solution.
   */
  eventWeight?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventParametersSchema: Schema<EventParameters> = s.object<EventParameters>(
  {
    eventType: s.string(),
    eventValueThreshold: s.optional(s.float64()),
    eventWeight: s.optional(s.float64()),
    _keysMap: {
      eventType: "EventType",
      eventValueThreshold: "EventValueThreshold",
      eventWeight: "EventWeight",
    },
  },
  { additionalProperties: s.json() },
);
