import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { casesFieldValueSchema, type CasesFieldValue } from "./cases-field-value.js";
import { userUnionSchema, type UserUnion } from "./user-union.js";

export type DomainsCasesRequest = {
  /** A unique identifier of a template. */
  templateId: string;
  /** An array of objects with field ID (matching ListFields/DescribeField) and value union data. */
  fields: CasesFieldValue[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Exactly one member is set. */
  performedBy?: UserUnion;
  /**
   * A map of key-value pairs that represent tags on a resource. Tags are used to organize, track,
   * or control access for this resource.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsCasesRequestSchema: Schema<DomainsCasesRequest> = s.object<DomainsCasesRequest>(
  {
    templateId: s.string(),
    fields: s.array(s.lazy(() => casesFieldValueSchema)),
    clientToken: s.optional(s.string()),
    performedBy: s.optional(s.lazy(() => userUnionSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
