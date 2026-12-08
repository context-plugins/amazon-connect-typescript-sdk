import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { casesFieldValueSchema, type CasesFieldValue } from "./cases-field-value.js";
import { userUnionSchema, type UserUnion } from "./user-union.js";

export type DomainsCasesRequestUpdateCase = {
  /**
   * An array of objects with fieldId (matching ListFields/DescribeField) and value union data,
   * structured identical to CreateCase.
   */
  fields: CasesFieldValue[];
  /** Exactly one member is set. */
  performedBy?: UserUnion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsCasesRequestUpdateCaseSchema: Schema<DomainsCasesRequestUpdateCase> =
  s.object<DomainsCasesRequestUpdateCase>(
    {
      fields: s.array(s.lazy(() => casesFieldValueSchema)),
      performedBy: s.optional(s.lazy(() => userUnionSchema)),
    },
    { additionalProperties: s.json() },
  );
