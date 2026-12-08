import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hierarchyGroupMatchTypeSchema, type HierarchyGroupMatchType } from "./hierarchy-group-match-type.js";

export type HierarchyGroupCondition = {
  /** The value in the hierarchy group condition. */
  value?: string;
  /** The type of hierarchy group match. */
  hierarchyGroupMatchType?: HierarchyGroupMatchType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hierarchyGroupConditionSchema: Schema<HierarchyGroupCondition> =
  s.object<HierarchyGroupCondition>(
    {
      value: s.optional(s.string()),
      hierarchyGroupMatchType: s.optional(s.lazy(() => hierarchyGroupMatchTypeSchema)),
      _keysMap: {
        value: "Value",
        hierarchyGroupMatchType: "HierarchyGroupMatchType",
      },
    },
    { additionalProperties: s.json() },
  );
