import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { openHoursSchema, type OpenHours } from "./open-hours.js";
import { restrictedPeriodsSchema, type RestrictedPeriods } from "./restricted-periods.js";

export type TimeWindow = {
  /** Exactly one member is set. */
  openHours: OpenHours;
  /** Exactly one member is set. */
  restrictedPeriods?: RestrictedPeriods;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeWindowSchema: Schema<TimeWindow> = s.object<TimeWindow>(
  {
    openHours: openHoursSchema,
    restrictedPeriods: s.optional(s.lazy(() => restrictedPeriodsSchema)),
  },
  { additionalProperties: s.json() },
);
