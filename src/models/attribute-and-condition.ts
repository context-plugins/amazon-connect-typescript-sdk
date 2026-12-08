import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hierarchyGroupConditionSchema, type HierarchyGroupCondition } from "./hierarchy-group-condition.js";
import { tagConditionSchema, type TagCondition } from "./tag-condition.js";

export type AttributeAndCondition = {
  /** A leaf node condition which can be used to specify a tag condition. */
  tagConditions?: TagCondition[];
  hierarchyGroupCondition?: HierarchyGroupCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeAndConditionSchema: Schema<AttributeAndCondition> = s.object<AttributeAndCondition>(
  {
    tagConditions: s.optional(s.array(s.lazy(() => tagConditionSchema))),
    hierarchyGroupCondition: s.optional(s.lazy(() => hierarchyGroupConditionSchema)),
    _keysMap: {
      tagConditions: "TagConditions",
      hierarchyGroupCondition: "HierarchyGroupCondition",
    },
  },
  { additionalProperties: s.json() },
);
