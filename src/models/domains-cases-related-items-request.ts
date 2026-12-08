import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relatedItemInputContentSchema, type RelatedItemInputContent } from "./related-item-input-content.js";
import { userUnionSchema, type UserUnion } from "./user-union.js";

export type DomainsCasesRelatedItemsRequest = {
  /** The type of a related item. */
  type: string;
  /** Exactly one member is set. */
  content: RelatedItemInputContent;
  /** Exactly one member is set. */
  performedBy?: UserUnion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsCasesRelatedItemsRequestSchema: Schema<DomainsCasesRelatedItemsRequest> =
  s.object<DomainsCasesRelatedItemsRequest>(
    {
      type: s.string(),
      content: relatedItemInputContentSchema,
      performedBy: s.optional(s.lazy(() => userUnionSchema)),
    },
    { additionalProperties: s.json() },
  );
