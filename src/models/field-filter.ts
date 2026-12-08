import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { casesFieldValueSchema, type CasesFieldValue } from "./cases-field-value.js";

/** Exactly one member is set. */
export type FieldFilter = {
  equalTo?: CasesFieldValue;
  contains?: CasesFieldValue;
  greaterThan?: CasesFieldValue;
  greaterThanOrEqualTo?: CasesFieldValue;
  lessThan?: CasesFieldValue;
  lessThanOrEqualTo?: CasesFieldValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldFilterSchema: Schema<FieldFilter> = s.object<FieldFilter>(
  {
    equalTo: s.optional(s.lazy(() => casesFieldValueSchema)),
    contains: s.optional(s.lazy(() => casesFieldValueSchema)),
    greaterThan: s.optional(s.lazy(() => casesFieldValueSchema)),
    greaterThanOrEqualTo: s.optional(s.lazy(() => casesFieldValueSchema)),
    lessThan: s.optional(s.lazy(() => casesFieldValueSchema)),
    lessThanOrEqualTo: s.optional(s.lazy(() => casesFieldValueSchema)),
  },
  { additionalProperties: s.json() },
);
