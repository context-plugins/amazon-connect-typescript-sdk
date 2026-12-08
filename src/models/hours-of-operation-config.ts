import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { daySchema, type Day } from "./day.js";
import {
  hoursOfOperationTimeSliceSchema,
  type HoursOfOperationTimeSlice,
} from "./hours-of-operation-time-slice.js";

export type HoursOfOperationConfig = {
  /** The day that the hours of operation applies to. */
  day: Day;
  startTime: HoursOfOperationTimeSlice;
  endTime: HoursOfOperationTimeSlice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hoursOfOperationConfigSchema: Schema<HoursOfOperationConfig> = s.object<HoursOfOperationConfig>(
  {
    day: daySchema,
    startTime: hoursOfOperationTimeSliceSchema,
    endTime: hoursOfOperationTimeSliceSchema,
    _keysMap: {
      day: "Day",
      startTime: "StartTime",
      endTime: "EndTime",
    },
  },
  { additionalProperties: s.json() },
);
