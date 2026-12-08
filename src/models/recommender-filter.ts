import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecommenderFilter = {
  /** The name of the recommender filter to apply. */
  name?: string;
  /**
   * The values to use when filtering recommendations. For each placeholder parameter in your filter
   * expression, provide the parameter name (in matching case) as a key and the filter value(s) as
   * the corresponding value. Separate multiple values for one parameter with a comma.
   */
  values?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommenderFilterSchema: Schema<RecommenderFilter> = s.object<RecommenderFilter>(
  {
    name: s.optional(s.string()),
    values: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
