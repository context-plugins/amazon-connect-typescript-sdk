import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecommendationDiversityConfig = {
  /** Whether diversity-aware recommendations are enabled for this request. */
  enabled: boolean;
  /**
   * An optional map of placeholder name to integer cap value used to resolve $name placeholders
   * defined in the recommender's DiversityConfig at inference time. Up to 2 entries are supported.
   */
  values?: Record<string, number>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationDiversityConfigSchema: Schema<RecommendationDiversityConfig> =
  s.object<RecommendationDiversityConfig>(
    {
      enabled: s.boolean(),
      values: s.optional(s.record(s.string(), s.int())),
      _keysMap: {
        enabled: "Enabled",
        values: "Values",
      },
    },
    { additionalProperties: s.json() },
  );
