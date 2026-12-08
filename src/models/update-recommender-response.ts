import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateRecommenderResponse = {
  /** The name of the recommender that was updated. */
  recommenderName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRecommenderResponseSchema: Schema<UpdateRecommenderResponse> =
  s.object<UpdateRecommenderResponse>(
    {
      recommenderName: s.string(),
      _keysMap: {
        recommenderName: "RecommenderName",
      },
    },
    { additionalProperties: s.json() },
  );
