import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeAndConditionSchema, type AttributeAndCondition } from "./attribute-and-condition.js";
import { hierarchyGroupConditionSchema, type HierarchyGroupCondition } from "./hierarchy-group-condition.js";
import { tagConditionSchema, type TagCondition } from "./tag-condition.js";

export type ControlPlaneUserAttributeFilter = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: AttributeAndCondition[];
  andCondition?: AttributeAndCondition;
  tagCondition?: TagCondition;
  hierarchyGroupCondition?: HierarchyGroupCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const controlPlaneUserAttributeFilterSchema: Schema<ControlPlaneUserAttributeFilter> =
  s.object<ControlPlaneUserAttributeFilter>(
    {
      orConditions: s.optional(s.array(s.lazy(() => attributeAndConditionSchema))),
      andCondition: s.optional(s.lazy(() => attributeAndConditionSchema)),
      tagCondition: s.optional(s.lazy(() => tagConditionSchema)),
      hierarchyGroupCondition: s.optional(s.lazy(() => hierarchyGroupConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andCondition: "AndCondition",
        tagCondition: "TagCondition",
        hierarchyGroupCondition: "HierarchyGroupCondition",
      },
    },
    { additionalProperties: s.json() },
  );
