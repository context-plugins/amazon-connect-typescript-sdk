import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldValueUnionSchema, type FieldValueUnion } from "./field-value-union.js";

export type CaseSlaConfiguration = {
  /** Name of an SLA. */
  name: string;
  /** Type of SLA for Case SlaAssignmentType. @default "CaseField" */
  type?: "CaseField";
  /** Unique identifier of a Case field. */
  fieldId?: string;
  /**
   * Represents a list of target field values for the fieldId specified in CaseSlaConfiguration. The
   * SLA is considered met if any one of these target field values matches the actual field value.
   */
  targetFieldValues?: FieldValueUnion[];
  /** Target duration in minutes within which an SLA should be completed. */
  targetSlaMinutes: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const caseSlaConfigurationSchema: Schema<CaseSlaConfiguration> = s.object<CaseSlaConfiguration>(
  {
    name: s.string(),
    type: s.defaulted(s.literal("CaseField"), "CaseField"),
    fieldId: s.optional(s.string()),
    targetFieldValues: s.optional(s.array(s.lazy(() => fieldValueUnionSchema))),
    targetSlaMinutes: s.int(),
    _keysMap: {
      name: "Name",
      type: "Type",
      fieldId: "FieldId",
      targetFieldValues: "TargetFieldValues",
      targetSlaMinutes: "TargetSlaMinutes",
    },
  },
  { additionalProperties: s.json() },
);
