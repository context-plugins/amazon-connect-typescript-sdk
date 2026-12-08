import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hoursOfOperationOverrideConfigSchema,
  type HoursOfOperationOverrideConfig,
} from "./hours-of-operation-override-config.js";
import { overrideTypeSchema, type OverrideType } from "./override-type.js";
import { recurrenceConfigSchema, type RecurrenceConfig } from "./recurrence-config.js";

export type HoursOfOperationOverride = {
  /** The identifier for the hours of operation override. */
  hoursOfOperationOverrideId?: string;
  /** The identifier for the hours of operation. */
  hoursOfOperationId?: string;
  /** The Amazon Resource Name (ARN) for the hours of operation. */
  hoursOfOperationArn?: string;
  /** The name of the hours of operation override. */
  name?: string;
  /** The description of the hours of operation override. */
  description?: string;
  /**
   * Configuration information for the hours of operation override: day, start time, and end time.
   */
  config?: HoursOfOperationOverrideConfig[];
  /** The date from which the hours of operation override would be effective. */
  effectiveFrom?: string;
  /** The date until the hours of operation override is effective. */
  effectiveTill?: string;
  recurrenceConfig?: RecurrenceConfig;
  /** Whether the override will be defined as a standard or as a recurring event. */
  overrideType?: OverrideType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hoursOfOperationOverrideSchema: Schema<HoursOfOperationOverride> =
  s.object<HoursOfOperationOverride>(
    {
      hoursOfOperationOverrideId: s.optional(s.string()),
      hoursOfOperationId: s.optional(s.string()),
      hoursOfOperationArn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      config: s.optional(s.array(s.lazy(() => hoursOfOperationOverrideConfigSchema))),
      effectiveFrom: s.optional(s.string()),
      effectiveTill: s.optional(s.string()),
      recurrenceConfig: s.optional(s.lazy(() => recurrenceConfigSchema)),
      overrideType: s.optional(s.lazy(() => overrideTypeSchema)),
      _keysMap: {
        hoursOfOperationOverrideId: "HoursOfOperationOverrideId",
        hoursOfOperationId: "HoursOfOperationId",
        hoursOfOperationArn: "HoursOfOperationArn",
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
