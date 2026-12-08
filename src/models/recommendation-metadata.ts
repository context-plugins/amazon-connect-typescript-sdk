import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecommendationMetadata = {
  /**
   * A list of metadata column names from your Items dataset to include in the recommendation
   * response.
   */
  columns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationMetadataSchema: Schema<RecommendationMetadata> = s.object<RecommendationMetadata>(
  {
    columns: s.optional(s.array(s.string())),
    _keysMap: {
      columns: "Columns",
    },
  },
  { additionalProperties: s.json() },
);
