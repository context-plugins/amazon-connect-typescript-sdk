import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { casesFieldValueUnionSchema, type CasesFieldValueUnion } from "./cases-field-value-union.js";

export type SlaConfiguration = {
  /** Name of an SLA. */
  name: string;
  /** Type of SLA. */
  type: string;
  /** Status of an SLA. */
  status: string;
  /** Unique identifier of a field. */
  fieldId?: string;
  /** Represents a list of target field values for the fieldId specified in SlaConfiguration. */
  targetFieldValues?: CasesFieldValueUnion[];
  /** Target time by which an SLA should be completed. */
  targetTime: Date;
  /** Time at which an SLA was completed. */
  completionTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const slaConfigurationSchema: Schema<SlaConfiguration> = s.object<SlaConfiguration>(
  {
    name: s.string(),
    type: s.string(),
    status: s.string(),
    fieldId: s.optional(s.string()),
    targetFieldValues: s.optional(s.array(s.lazy(() => casesFieldValueUnionSchema))),
    targetTime: s.dateTime(),
    completionTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
