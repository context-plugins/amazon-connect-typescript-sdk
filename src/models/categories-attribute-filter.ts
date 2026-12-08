import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  categoriesAttributeAndConditionSchema,
  type CategoriesAttributeAndCondition,
} from "./categories-attribute-and-condition.js";
import { tagConditionSchema, type TagCondition } from "./tag-condition.js";

export type CategoriesAttributeFilter = {
  /**
   * A list of conditions that the filter evaluates using OR logic. A category segment matches when
   * at least one of the conditions in the list is met.
   */
  orConditions?: CategoriesAttributeAndCondition[];
  andCondition?: CategoriesAttributeAndCondition;
  tagCondition?: TagCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const categoriesAttributeFilterSchema: Schema<CategoriesAttributeFilter> =
  s.object<CategoriesAttributeFilter>(
    {
      orConditions: s.optional(s.array(s.lazy(() => categoriesAttributeAndConditionSchema))),
      andCondition: s.optional(s.lazy(() => categoriesAttributeAndConditionSchema)),
      tagCondition: s.optional(s.lazy(() => tagConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andCondition: "AndCondition",
        tagCondition: "TagCondition",
      },
    },
    { additionalProperties: s.json() },
  );
