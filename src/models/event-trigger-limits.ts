import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { periodSchema, type Period } from "./period.js";

export type EventTriggerLimits = {
  /**
   * In milliseconds. Specifies that an event will only trigger the destination if it is processed
   * within a certain latency period.
   */
  eventExpiration?: number;
  /** A list of time periods during which the limits apply. */
  periods?: Period[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventTriggerLimitsSchema: Schema<EventTriggerLimits> = s.object<EventTriggerLimits>(
  {
    eventExpiration: s.optional(s.int()),
    periods: s.optional(s.array(s.lazy(() => periodSchema))),
    _keysMap: {
      eventExpiration: "EventExpiration",
      periods: "Periods",
    },
  },
  { additionalProperties: s.json() },
);
