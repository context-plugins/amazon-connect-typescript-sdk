import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommenderFilterSchema, type RecommenderFilter } from "./recommender-filter.js";
import {
  recommenderPromotionalFilterSchema,
  type RecommenderPromotionalFilter,
} from "./recommender-promotional-filter.js";

export type Recommender = {
  /** The unique name of the recommender. */
  name: string;
  /**
   * A list of filters to apply to the returned recommendations. Filters define criteria for
   * including or excluding items from the recommendation results.
   */
  filters?: RecommenderFilter[];
  /**
   * A list of promotional filters to apply to the recommendations. Promotional filters allow you to
   * promote specific items within a configurable subset of recommendation results.
   */
  promotionalFilters?: RecommenderPromotionalFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommenderSchema: Schema<Recommender> = s.object<Recommender>(
  {
    name: s.string(),
    filters: s.optional(s.array(s.lazy(() => recommenderFilterSchema))),
    promotionalFilters: s.optional(s.array(s.lazy(() => recommenderPromotionalFilterSchema))),
    _keysMap: {
      name: "Name",
      filters: "Filters",
      promotionalFilters: "PromotionalFilters",
    },
  },
  { additionalProperties: s.json() },
);
