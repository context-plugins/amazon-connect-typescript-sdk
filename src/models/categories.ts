import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categoryDetailsSchema, type CategoryDetails } from "./category-details.js";

export type Categories = {
  /** The category rules that have been matched in the analyzed segment. */
  matchedCategories: string[];
  /** The category rule that was matched and when it occurred in the transcript. */
  matchedDetails: Record<string, CategoryDetails>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const categoriesSchema: Schema<Categories> = s.object<Categories>(
  {
    matchedCategories: s.array(s.string()),
    matchedDetails: s.record(
      s.string(),
      s.lazy(() => categoryDetailsSchema),
    ),
    _keysMap: {
      matchedCategories: "MatchedCategories",
      matchedDetails: "MatchedDetails",
    },
  },
  { additionalProperties: s.json() },
);
