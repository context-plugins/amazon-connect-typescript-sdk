import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecommenderPromotionalFilter = {
  /** The name of the recommender filter to use for the promotion. */
  name?: string;
  /**
   * The values to use when promoting items. For each placeholder parameter in your promotion's
   * filter expression, provide the parameter name (in matching case) as a key and the filter
   * value(s) as the corresponding value. Separate multiple values for one parameter with a comma.
   */
  values?: Record<string, string>;
  /** The name of the promotion. */
  promotionName?: string;
  /** The percentage of recommended items to apply the promotion to. */
  percentPromotedItems?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommenderPromotionalFilterSchema: Schema<RecommenderPromotionalFilter> =
  s.object<RecommenderPromotionalFilter>(
    {
      name: s.optional(s.string()),
      values: s.optional(s.record(s.string(), s.string())),
      promotionName: s.optional(s.string()),
      percentPromotedItems: s.optional(s.int()),
      _keysMap: {
        name: "Name",
        values: "Values",
        promotionName: "PromotionName",
        percentPromotedItems: "PercentPromotedItems",
      },
    },
    { additionalProperties: s.json() },
  );
