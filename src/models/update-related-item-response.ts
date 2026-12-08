import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relatedItemContentSchema, type RelatedItemContent } from "./related-item-content.js";
import { userUnionSchema, type UserUnion } from "./user-union.js";

export type UpdateRelatedItemResponse = {
  /** The unique identifier of the updated related item. */
  relatedItemId: string;
  /** The Amazon Resource Name (ARN) of the updated related item. */
  relatedItemArn: string;
  /** Type of the updated related item. */
  type: string;
  /** Exactly one member is set. */
  content: RelatedItemContent;
  /** Time at which the related item was associated with the case. */
  associationTime: Date;
  /**
   * A map of key-value pairs that represent tags on a resource. Tags are used to organize, track,
   * or control access for this resource.
   */
  tags?: Record<string, string>;
  /** Exactly one member is set. */
  lastUpdatedUser?: UserUnion;
  /** Exactly one member is set. */
  createdBy?: UserUnion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRelatedItemResponseSchema: Schema<UpdateRelatedItemResponse> =
  s.object<UpdateRelatedItemResponse>(
    {
      relatedItemId: s.string(),
      relatedItemArn: s.string(),
      type: s.string(),
      content: relatedItemContentSchema,
      associationTime: s.dateTime(),
      tags: s.optional(s.record(s.string(), s.string())),
      lastUpdatedUser: s.optional(s.lazy(() => userUnionSchema)),
      createdBy: s.optional(s.lazy(() => userUnionSchema)),
    },
    { additionalProperties: s.json() },
  );
