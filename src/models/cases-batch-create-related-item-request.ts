import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchCreateRelatedItemIdentifierSchema,
  type BatchCreateRelatedItemIdentifier,
} from "./batch-create-related-item-identifier.js";
import { relatedItemInputContentSchema, type RelatedItemInputContent } from "./related-item-input-content.js";
import { userUnionSchema, type UserUnion } from "./user-union.js";

export type CasesBatchCreateRelatedItemRequest = {
  /** The unique identifier of the Cases domain. */
  domainId: string;
  /** Exactly one member is set. */
  content: RelatedItemInputContent;
  /**
   * The list of cases to associate the related item with. All cases must belong to the same domain.
   */
  cases: BatchCreateRelatedItemIdentifier[];
  /** Exactly one member is set. */
  performedBy?: UserUnion;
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

export const casesBatchCreateRelatedItemRequestSchema: Schema<CasesBatchCreateRelatedItemRequest> =
  s.object<CasesBatchCreateRelatedItemRequest>(
    {
      domainId: s.string(),
      content: relatedItemInputContentSchema,
      cases: s.array(s.lazy(() => batchCreateRelatedItemIdentifierSchema)),
      performedBy: s.optional(s.lazy(() => userUnionSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
