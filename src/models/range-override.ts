import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RangeOverride = {
  /** The start time of when to include objects. */
  start: number;
  /** The end time of when to include objects. */
  end?: number;
  /** The unit for start and end. @default "DAYS" */
  unit?: "DAYS";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rangeOverrideSchema: Schema<RangeOverride> = s.object<RangeOverride>(
  {
    start: s.int(),
    end: s.optional(s.int()),
    unit: s.defaulted(s.literal("DAYS"), "DAYS"),
    _keysMap: {
      start: "Start",
      end: "End",
      unit: "Unit",
    },
  },
  { additionalProperties: s.json() },
);
