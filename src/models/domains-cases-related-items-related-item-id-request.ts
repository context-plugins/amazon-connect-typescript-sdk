import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  relatedItemUpdateContentSchema,
  type RelatedItemUpdateContent,
} from "./related-item-update-content.js";
import { userUnionSchema, type UserUnion } from "./user-union.js";

export type DomainsCasesRelatedItemsRelatedItemIdRequest = {
  /** Exactly one member is set. */
  content: RelatedItemUpdateContent;
  /** Exactly one member is set. */
  performedBy?: UserUnion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsCasesRelatedItemsRelatedItemIdRequestSchema: Schema<DomainsCasesRelatedItemsRelatedItemIdRequest> =
  s.object<DomainsCasesRelatedItemsRelatedItemIdRequest>(
    {
      content: relatedItemUpdateContentSchema,
      performedBy: s.optional(s.lazy(() => userUnionSchema)),
    },
    { additionalProperties: s.json() },
  );
