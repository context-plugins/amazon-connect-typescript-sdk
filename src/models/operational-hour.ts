import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { overrideTimeSliceSchema, type OverrideTimeSlice } from "./override-time-slice.js";

export type OperationalHour = {
  start?: OverrideTimeSlice;
  end?: OverrideTimeSlice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const operationalHourSchema: Schema<OperationalHour> = s.object<OperationalHour>(
  {
    start: s.optional(s.lazy(() => overrideTimeSliceSchema)),
    end: s.optional(s.lazy(() => overrideTimeSliceSchema)),
    _keysMap: {
      start: "Start",
      end: "End",
    },
  },
  { additionalProperties: s.json() },
);
