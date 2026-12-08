import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { overrideHourSchema, type OverrideHour } from "./override-hour.js";

export type EffectiveOverrideHours = {
  /** The date that the hours of operation override applies to. */
  date?: string;
  /** Information about the hours of operation overrides that apply to a specific date. */
  overrideHours?: OverrideHour[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const effectiveOverrideHoursSchema: Schema<EffectiveOverrideHours> = s.object<EffectiveOverrideHours>(
  {
    date: s.optional(s.string()),
    overrideHours: s.optional(s.array(s.lazy(() => overrideHourSchema))),
    _keysMap: {
      date: "Date",
      overrideHours: "OverrideHours",
    },
  },
  { additionalProperties: s.json() },
);
