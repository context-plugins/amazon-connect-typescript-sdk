import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RestrictedPeriod = {
  name?: string;
  startDate: string;
  endDate: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restrictedPeriodSchema: Schema<RestrictedPeriod> = s.object<RestrictedPeriod>(
  {
    name: s.optional(s.string()),
    startDate: s.string(),
    endDate: s.string(),
  },
  { additionalProperties: s.json() },
);
