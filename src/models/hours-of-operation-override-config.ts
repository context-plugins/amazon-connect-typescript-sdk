import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dayHoursOfOperationOverrideConfigSchema,
  type DayHoursOfOperationOverrideConfig,
} from "./day-hours-of-operation-override-config.js";
import { overrideTimeSliceSchema, type OverrideTimeSlice } from "./override-time-slice.js";

export type HoursOfOperationOverrideConfig = {
  /** The day that the hours of operation override applies to. */
  day?: DayHoursOfOperationOverrideConfig;
  startTime?: OverrideTimeSlice;
  endTime?: OverrideTimeSlice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hoursOfOperationOverrideConfigSchema: Schema<HoursOfOperationOverrideConfig> =
  s.object<HoursOfOperationOverrideConfig>(
    {
      day: s.optional(s.lazy(() => dayHoursOfOperationOverrideConfigSchema)),
      startTime: s.optional(s.lazy(() => overrideTimeSliceSchema)),
      endTime: s.optional(s.lazy(() => overrideTimeSliceSchema)),
      _keysMap: {
        day: "Day",
        startTime: "StartTime",
        endTime: "EndTime",
      },
    },
    { additionalProperties: s.json() },
  );
