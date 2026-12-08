import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldIdentifierSchema, type FieldIdentifier } from "./field-identifier.js";

export type FieldsConfiguration = {
  /**
   * The fields whose values to take from the source case. Each field must exist on the source case
   * and must be a field that can be merged. Don't list the same field more than once.
   */
  fieldIds: FieldIdentifier[];
  /**
   * The unique identifier of the case to take the field values from. This must be the secondary
   * case.
   */
  sourceCaseId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldsConfigurationSchema: Schema<FieldsConfiguration> = s.object<FieldsConfiguration>(
  {
    fieldIds: s.array(s.lazy(() => fieldIdentifierSchema)),
    sourceCaseId: s.string(),
  },
  { additionalProperties: s.json() },
);
