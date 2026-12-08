import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { catalogItemSchema, type CatalogItem } from "./catalog-item.js";

export type Recommendation = {
  catalogItem?: CatalogItem;
  /** Recommendation Score between 0 and 1. */
  score?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationSchema: Schema<Recommendation> = s.object<Recommendation>(
  {
    catalogItem: s.optional(s.lazy(() => catalogItemSchema)),
    score: s.optional(s.float64()),
    _keysMap: {
      catalogItem: "CatalogItem",
      score: "Score",
    },
  },
  { additionalProperties: s.json() },
);
