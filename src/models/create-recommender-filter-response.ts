import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRecommenderFilterResponse = {
  /** The Amazon Resource Name (ARN) of the recommender filter. */
  recommenderFilterArn: string;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRecommenderFilterResponseSchema: Schema<CreateRecommenderFilterResponse> =
  s.object<CreateRecommenderFilterResponse>(
    {
      recommenderFilterArn: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        recommenderFilterArn: "RecommenderFilterArn",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
