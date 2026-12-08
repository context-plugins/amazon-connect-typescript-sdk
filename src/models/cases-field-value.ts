import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { casesFieldValueUnionSchema, type CasesFieldValueUnion } from "./cases-field-value-union.js";

export type CasesFieldValue = {
  /** Unique identifier of a field. */
  id: string;
  /** Exactly one member is set. */
  value: CasesFieldValueUnion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const casesFieldValueSchema: Schema<CasesFieldValue> = s.object<CasesFieldValue>(
  {
    id: s.string(),
    value: casesFieldValueUnionSchema,
  },
  { additionalProperties: s.json() },
);
