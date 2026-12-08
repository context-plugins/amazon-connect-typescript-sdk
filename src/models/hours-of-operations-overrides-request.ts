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

export type HoursOfOperationsOverridesRequest = {
  /** The name of the hours of operation override. */
  name: string;
  /** The description of the hours of operation override. */
  description?: string;
  /**
   * Configuration information for the hours of operation override: day, start time, and end time.
   */
  config: HoursOfOperationOverrideConfig[];
  /** The date from when the hours of operation override is effective. */
  effectiveFrom: string;
  /** The date until when the hours of operation override is effective. */
  effectiveTill: string;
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

export const hoursOfOperationsOverridesRequestSchema: Schema<HoursOfOperationsOverridesRequest> =
  s.object<HoursOfOperationsOverridesRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      config: s.array(s.lazy(() => hoursOfOperationOverrideConfigSchema)),
      effectiveFrom: s.string(),
      effectiveTill: s.string(),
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
