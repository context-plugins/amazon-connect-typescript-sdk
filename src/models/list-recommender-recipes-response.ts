import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommenderRecipeSchema, type RecommenderRecipe } from "./recommender-recipe.js";

export type ListRecommenderRecipesResponse = {
  /**
   * A token to retrieve the next page of results. Null if there are no more results to retrieve.
   */
  nextToken?: string;
  /** A list of available recommender recipes and their properties. */
  recommenderRecipes?: RecommenderRecipe[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRecommenderRecipesResponseSchema: Schema<ListRecommenderRecipesResponse> =
  s.object<ListRecommenderRecipesResponse>(
    {
      nextToken: s.optional(s.string()),
      recommenderRecipes: s.optional(s.array(s.lazy(() => recommenderRecipeSchema))),
      _keysMap: {
        nextToken: "NextToken",
        recommenderRecipes: "RecommenderRecipes",
      },
    },
    { additionalProperties: s.json() },
  );
