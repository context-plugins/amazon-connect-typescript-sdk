import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScheduledExecutions = {
  /** The timestamp of the next scheduled execution. */
  nextExecutedAt?: Date;
  /** The timestamp of the last successful scheduled execution. */
  lastExecutedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledExecutionsSchema: Schema<ScheduledExecutions> = s.object<ScheduledExecutions>(
  {
    nextExecutedAt: s.optional(s.dateTime()),
    lastExecutedAt: s.optional(s.dateTime()),
    _keysMap: {
      nextExecutedAt: "NextExecutedAt",
      lastExecutedAt: "LastExecutedAt",
    },
  },
  { additionalProperties: s.json() },
);
