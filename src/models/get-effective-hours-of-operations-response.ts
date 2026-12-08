import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  effectiveHoursOfOperationsSchema,
  type EffectiveHoursOfOperations,
} from "./effective-hours-of-operations.js";
import { effectiveOverrideHoursSchema, type EffectiveOverrideHours } from "./effective-override-hours.js";

export type GetEffectiveHoursOfOperationsResponse = {
  /** Information about the effective hours of operations. */
  effectiveHoursOfOperationList?: EffectiveHoursOfOperations[];
  /**
   * Information about override configurations applied to the base hours of operation to calculate
   * the effective hours. For more information about how override types are applied, see Build your
   * list of overrides in the Administrator Guide.
   */
  effectiveOverrideHoursList?: EffectiveOverrideHours[];
  /** The time zone for the hours of operation. */
  timeZone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEffectiveHoursOfOperationsResponseSchema: Schema<GetEffectiveHoursOfOperationsResponse> =
  s.object<GetEffectiveHoursOfOperationsResponse>(
    {
      effectiveHoursOfOperationList: s.optional(s.array(s.lazy(() => effectiveHoursOfOperationsSchema))),
      effectiveOverrideHoursList: s.optional(s.array(s.lazy(() => effectiveOverrideHoursSchema))),
      timeZone: s.optional(s.string()),
      _keysMap: {
        effectiveHoursOfOperationList: "EffectiveHoursOfOperationList",
        effectiveOverrideHoursList: "EffectiveOverrideHoursList",
        timeZone: "TimeZone",
      },
    },
    { additionalProperties: s.json() },
  );
