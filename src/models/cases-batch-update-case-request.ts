import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchUpdateCaseIdentifierSchema,
  type BatchUpdateCaseIdentifier,
} from "./batch-update-case-identifier.js";
import { fieldValueInputSchema, type FieldValueInput } from "./field-value-input.js";
import { userUnionSchema, type UserUnion } from "./user-union.js";

export type CasesBatchUpdateCaseRequest = {
  /** The unique identifier of the Cases domain. */
  domainId: string;
  /** The list of cases to update. All cases must belong to the same domain. */
  cases: BatchUpdateCaseIdentifier[];
  /**
   * An array of objects, each with a fieldIdentifier and a value. You can identify each field by
   * its ID or by its name; identifying a field by name is supported only in BatchUpdateCase. The
   * same field values are applied to every case in the request. This field must be present, but can
   * be an empty list when you provide the top-level title, status, or customerId parameters. Do not
   * include title, status, or customerId in this list; set those values only through their
   * top-level parameters. Duplicating them in fields results in a validation error.
   */
  fields: FieldValueInput[];
  /** Exactly one member is set. */
  performedBy?: UserUnion;
  /** The title to apply to all cases in the request. */
  title?: string;
  /** The status to apply to all cases in the request. */
  status?: string;
  /** The ARN of the customer profile to associate with all cases in the request. */
  customerId?: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs. If you retry a request with the same
   * client token, the service returns the original response instead of processing the request
   * again. If you reuse a client token with different request parameters, the request fails with a
   * ConflictException.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const casesBatchUpdateCaseRequestSchema: Schema<CasesBatchUpdateCaseRequest> =
  s.object<CasesBatchUpdateCaseRequest>(
    {
      domainId: s.string(),
      cases: s.array(s.lazy(() => batchUpdateCaseIdentifierSchema)),
      fields: s.array(s.lazy(() => fieldValueInputSchema)),
      performedBy: s.optional(s.lazy(() => userUnionSchema)),
      title: s.optional(s.string()),
      status: s.optional(s.string()),
      customerId: s.optional(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
