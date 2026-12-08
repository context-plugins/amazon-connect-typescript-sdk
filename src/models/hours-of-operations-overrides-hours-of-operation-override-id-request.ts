import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hoursOfOperationOverrideConfigSchema,
  type HoursOfOperationOverrideConfig,
} from "./hours-of-operation-override-config.js";
import {
  overrideTypeVariantNpoxkySchema,
  type OverrideTypeVariantNpoxky,
} from "./override-type-variant-npoxky.js";
import { recurrenceConfigSchema, type RecurrenceConfig } from "./recurrence-config.js";

export type HoursOfOperationsOverridesHoursOfOperationOverrideIdRequest = {
  /** The name of the hours of operation override. */
  name?: string;
  /** The description of the hours of operation override. */
  description?: string;
  /**
   * Configuration information for the hours of operation override: day, start time, and end time.
   */
  config?: HoursOfOperationOverrideConfig[];
  /** The date from when the hours of operation override would be effective. */
  effectiveFrom?: string;
  /** The date until the hours of operation override is effective. */
  effectiveTill?: string;
  recurrenceConfig?: RecurrenceConfig;
  /**
   * Whether the override will be defined as a standard or as a recurring event. For more
   * information about how override types are applied, see Build your list of overrides in the
   * Administrator Guide.
   */
  overrideType?: OverrideTypeVariantNpoxky;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hoursOfOperationsOverridesHoursOfOperationOverrideIdRequestSchema: Schema<HoursOfOperationsOverridesHoursOfOperationOverrideIdRequest> =
  s.object<HoursOfOperationsOverridesHoursOfOperationOverrideIdRequest>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      config: s.optional(s.array(s.lazy(() => hoursOfOperationOverrideConfigSchema))),
      effectiveFrom: s.optional(s.string()),
      effectiveTill: s.optional(s.string()),
      recurrenceConfig: s.optional(s.lazy(() => recurrenceConfigSchema)),
      overrideType: s.optional(s.lazy(() => overrideTypeVariantNpoxkySchema)),
      _keysMap: {
        name: "Name",
        description: "Description",
        config: "Config",
        effectiveFrom: "EffectiveFrom",
        effectiveTill: "EffectiveTill",
        recurrenceConfig: "RecurrenceConfig",
        overrideType: "OverrideType",
      },
    },
    { additionalProperties: s.json() },
  );
