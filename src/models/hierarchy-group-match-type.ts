import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of hierarchy group match. */
export const HierarchyGroupMatchType = {
  Exact: "EXACT",
  WithChildGroups: "WITH_CHILD_GROUPS",
} as const;
export type HierarchyGroupMatchType =
  | (typeof HierarchyGroupMatchType)[keyof typeof HierarchyGroupMatchType]
  | (string & {});

export const hierarchyGroupMatchTypeSchema: EnumSchema<HierarchyGroupMatchType> =
  s.enumOf<HierarchyGroupMatchType>(HierarchyGroupMatchType);
