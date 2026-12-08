import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { casesFieldValueUnionSchema, type CasesFieldValueUnion } from "./cases-field-value-union.js";

export type SlaInputConfiguration = {
  /** Name of an SLA. */
  name: string;
  /** Type of SLA. */
  type: string;
  /** Unique identifier of a field. */
  fieldId?: string;
  /**
   * Represents a list of target field values for the fieldId specified in SlaInputConfiguration.
   * The SLA is considered met if any one of these target field values matches the actual field
   * value.
   */
  targetFieldValues?: CasesFieldValueUnion[];
  /** Target duration in minutes within which an SLA should be completed. */
  targetSlaMinutes: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const slaInputConfigurationSchema: Schema<SlaInputConfiguration> = s.object<SlaInputConfiguration>(
  {
    name: s.string(),
    type: s.string(),
    fieldId: s.optional(s.string()),
    targetFieldValues: s.optional(s.array(s.lazy(() => casesFieldValueUnionSchema))),
    targetSlaMinutes: s.int(),
  },
  { additionalProperties: s.json() },
);
