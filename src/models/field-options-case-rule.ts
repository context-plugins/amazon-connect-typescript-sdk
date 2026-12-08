import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  parentChildFieldOptionsMappingSchema,
  type ParentChildFieldOptionsMapping,
} from "./parent-child-field-options-mapping.js";

export type FieldOptionsCaseRule = {
  /** The identifier of the parent field that controls options. */
  parentFieldId?: string;
  /** The identifier of the child field whose options are controlled. */
  childFieldId?: string;
  /** A mapping between a parent field option value and child field option values. */
  parentChildFieldOptionsMappings: ParentChildFieldOptionsMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldOptionsCaseRuleSchema: Schema<FieldOptionsCaseRule> = s.object<FieldOptionsCaseRule>(
  {
    parentFieldId: s.optional(s.string()),
    childFieldId: s.optional(s.string()),
    parentChildFieldOptionsMappings: s.array(s.lazy(() => parentChildFieldOptionsMappingSchema)),
  },
  { additionalProperties: s.json() },
);
