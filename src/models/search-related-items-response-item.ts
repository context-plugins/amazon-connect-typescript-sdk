import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relatedItemContentSchema, type RelatedItemContent } from "./related-item-content.js";
import { userUnionSchema, type UserUnion } from "./user-union.js";

export type SearchRelatedItemsResponseItem = {
  /** Unique identifier of a related item. */
  relatedItemId: string;
  /** Type of a related item. */
  type: string;
  /** Time at which a related item was associated with a case. */
  associationTime: Date;
  /** Exactly one member is set. */
  content: RelatedItemContent;
  /**
   * A map of key-value pairs that represent tags on a resource. Tags are used to organize, track,
   * or control access for this resource.
   */
  tags?: Record<string, string>;
  /** Exactly one member is set. */
  performedBy?: UserUnion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchRelatedItemsResponseItemSchema: Schema<SearchRelatedItemsResponseItem> =
  s.object<SearchRelatedItemsResponseItem>(
    {
      relatedItemId: s.string(),
      type: s.string(),
      associationTime: s.dateTime(),
      content: relatedItemContentSchema,
      tags: s.optional(s.record(s.string(), s.string())),
      performedBy: s.optional(s.lazy(() => userUnionSchema)),
    },
    { additionalProperties: s.json() },
  );
