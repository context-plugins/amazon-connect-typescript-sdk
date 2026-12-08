import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { casesFieldValueUnionSchema, type CasesFieldValueUnion } from "./cases-field-value-union.js";
import { fieldIdentifierUnionSchema, type FieldIdentifierUnion } from "./field-identifier-union.js";

export type FieldValueInput = {
  /** Exactly one member is set. */
  fieldIdentifier: FieldIdentifierUnion;
  /** Exactly one member is set. */
  value: CasesFieldValueUnion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldValueInputSchema: Schema<FieldValueInput> = s.object<FieldValueInput>(
  {
    fieldIdentifier: fieldIdentifierUnionSchema,
    value: casesFieldValueUnionSchema,
  },
  { additionalProperties: s.json() },
);
