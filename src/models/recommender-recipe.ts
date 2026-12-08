import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAmazonConnectServiceOperationsApiSchema,
  type NameAmazonConnectServiceOperationsApi,
} from "./name-amazon-connect-service-operations-api.js";

export type RecommenderRecipe = {
  /** The name of the recommender recipe. */
  name?: NameAmazonConnectServiceOperationsApi;
  /** A description of the recommender recipe's purpose and functionality. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommenderRecipeSchema: Schema<RecommenderRecipe> = s.object<RecommenderRecipe>(
  {
    name: s.optional(s.lazy(() => nameAmazonConnectServiceOperationsApiSchema)),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
