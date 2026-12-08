import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRecommenderResponse = {
  /** The ARN of the recommender */
  recommenderArn: string;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRecommenderResponseSchema: Schema<CreateRecommenderResponse> =
  s.object<CreateRecommenderResponse>(
    {
      recommenderArn: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        recommenderArn: "RecommenderArn",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
