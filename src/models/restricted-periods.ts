import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { restrictedPeriodSchema, type RestrictedPeriod } from "./restricted-period.js";

/** Exactly one member is set. */
export type RestrictedPeriods = {
  restrictedPeriodList?: RestrictedPeriod[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restrictedPeriodsSchema: Schema<RestrictedPeriods> = s.object<RestrictedPeriods>(
  {
    restrictedPeriodList: s.optional(s.array(s.lazy(() => restrictedPeriodSchema))),
  },
  { additionalProperties: s.json() },
);
