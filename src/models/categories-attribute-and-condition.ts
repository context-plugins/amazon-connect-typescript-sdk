import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagConditionSchema, type TagCondition } from "./tag-condition.js";

export type CategoriesAttributeAndCondition = {
  /** A list of tag conditions. All of the tag conditions must be met for the condition to match. */
  tagConditions?: TagCondition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const categoriesAttributeAndConditionSchema: Schema<CategoriesAttributeAndCondition> =
  s.object<CategoriesAttributeAndCondition>(
    {
      tagConditions: s.optional(s.array(s.lazy(() => tagConditionSchema))),
      _keysMap: {
        tagConditions: "TagConditions",
      },
    },
    { additionalProperties: s.json() },
  );
