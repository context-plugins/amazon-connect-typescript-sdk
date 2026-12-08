import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HoursOfOperationTimeSlice = {
  /** The hours. */
  hours: number;
  /** The minutes. */
  minutes: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hoursOfOperationTimeSliceSchema: Schema<HoursOfOperationTimeSlice> =
  s.object<HoursOfOperationTimeSlice>(
    {
      hours: s.int(),
      minutes: s.int(),
      _keysMap: {
        hours: "Hours",
        minutes: "Minutes",
      },
    },
    { additionalProperties: s.json() },
  );
