import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationalStatusSchema, type OperationalStatus } from "./operational-status.js";
import { overrideTimeSliceSchema, type OverrideTimeSlice } from "./override-time-slice.js";

export type OverrideHour = {
  start?: OverrideTimeSlice;
  end?: OverrideTimeSlice;
  /** Unique identifier name for the override. */
  overrideName?: string;
  /**
   * Indicates whether the status is open or closed during the override period. This status
   * determines how the override modifies the base hours of operation schedule.
   */
  operationalStatus?: OperationalStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const overrideHourSchema: Schema<OverrideHour> = s.object<OverrideHour>(
  {
    start: s.optional(s.lazy(() => overrideTimeSliceSchema)),
    end: s.optional(s.lazy(() => overrideTimeSliceSchema)),
    overrideName: s.optional(s.string()),
    operationalStatus: s.optional(s.lazy(() => operationalStatusSchema)),
    _keysMap: {
      start: "Start",
      end: "End",
      overrideName: "OverrideName",
      operationalStatus: "OperationalStatus",
    },
  },
  { additionalProperties: s.json() },
);
