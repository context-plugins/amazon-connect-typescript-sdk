import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimeRange = {
  startTime: string;
  endTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeRangeSchema: Schema<TimeRange> = s.object<TimeRange>(
  {
    startTime: s.string(),
    endTime: s.string(),
  },
  { additionalProperties: s.json() },
);
