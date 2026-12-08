import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RelatedItemsConfiguration = {
  /** Whether to move Comment related items to the primary case. */
  comment?: boolean;
  /**
   * Whether to move Case related items to the primary case. If the primary case already links to
   * the same case, the secondary case's link is removed instead of moved.
   */
  connectCase?: boolean;
  /**
   * Whether to move Contact related items to the primary case. If the same contact is related to
   * both cases, the primary case keeps its related item and gets any tag keys that only the
   * secondary case's related item has.
   */
  contact?: boolean;
  /** Whether to move Custom related items to the primary case. */
  custom?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relatedItemsConfigurationSchema: Schema<RelatedItemsConfiguration> =
  s.object<RelatedItemsConfiguration>(
    {
      comment: s.optional(s.boolean()),
      connectCase: s.optional(s.boolean()),
      contact: s.optional(s.boolean()),
      custom: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
