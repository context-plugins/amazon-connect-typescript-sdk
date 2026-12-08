import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relatedItemContentSchema, type RelatedItemContent } from "./related-item-content.js";
import { userUnionSchema, type UserUnion } from "./user-union.js";

export type SearchAllRelatedItemsResponseItem = {
  /** Unique identifier of a related item. */
  relatedItemId: string;
  /** A unique identifier of the case. */
  caseId: string;
  /** Type of a related item. */
  type: string;
  /** Time at which a related item was associated with a case. */
  associationTime: Date;
  /** Exactly one member is set. */
  content: RelatedItemContent;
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

export const searchAllRelatedItemsResponseItemSchema: Schema<SearchAllRelatedItemsResponseItem> =
  s.object<SearchAllRelatedItemsResponseItem>(
    {
      relatedItemId: s.string(),
      caseId: s.string(),
      type: s.string(),
      associationTime: s.dateTime(),
      content: relatedItemContentSchema,
      performedBy: s.optional(s.lazy(() => userUnionSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
