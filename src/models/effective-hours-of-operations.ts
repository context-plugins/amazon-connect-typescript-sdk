import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationalHourSchema, type OperationalHour } from "./operational-hour.js";

export type EffectiveHoursOfOperations = {
  /** The date that the hours of operation or overrides applies to. */
  date?: string;
  /** Information about the hours of operations with the effective override applied. */
  operationalHours?: OperationalHour[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const effectiveHoursOfOperationsSchema: Schema<EffectiveHoursOfOperations> =
  s.object<EffectiveHoursOfOperations>(
    {
      date: s.optional(s.string()),
      operationalHours: s.optional(s.array(s.lazy(() => operationalHourSchema))),
      _keysMap: {
        date: "Date",
        operationalHours: "OperationalHours",
      },
    },
    { additionalProperties: s.json() },
  );
