import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Schedule = {
  startTime: Date;
  endTime: Date;
  refreshFrequency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleSchema: Schema<Schedule> = s.object<Schedule>(
  {
    startTime: s.dateTime(),
    endTime: s.dateTime(),
    refreshFrequency: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
