import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recurrencePatternSchema, type RecurrencePattern } from "./recurrence-pattern.js";

export type RecurrenceConfig = {
  recurrencePattern: RecurrencePattern;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recurrenceConfigSchema: Schema<RecurrenceConfig> = s.object<RecurrenceConfig>(
  {
    recurrencePattern: recurrencePatternSchema,
    _keysMap: {
      recurrencePattern: "RecurrencePattern",
    },
  },
  { additionalProperties: s.json() },
);
