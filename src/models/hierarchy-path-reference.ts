import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hierarchyGroupSummaryReferenceSchema,
  type HierarchyGroupSummaryReference,
} from "./hierarchy-group-summary-reference.js";

export type HierarchyPathReference = {
  levelOne?: HierarchyGroupSummaryReference;
  levelTwo?: HierarchyGroupSummaryReference;
  levelThree?: HierarchyGroupSummaryReference;
  levelFour?: HierarchyGroupSummaryReference;
  levelFive?: HierarchyGroupSummaryReference;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hierarchyPathReferenceSchema: Schema<HierarchyPathReference> = s.object<HierarchyPathReference>(
  {
    levelOne: s.optional(s.lazy(() => hierarchyGroupSummaryReferenceSchema)),
    levelTwo: s.optional(s.lazy(() => hierarchyGroupSummaryReferenceSchema)),
    levelThree: s.optional(s.lazy(() => hierarchyGroupSummaryReferenceSchema)),
    levelFour: s.optional(s.lazy(() => hierarchyGroupSummaryReferenceSchema)),
    levelFive: s.optional(s.lazy(() => hierarchyGroupSummaryReferenceSchema)),
    _keysMap: {
      levelOne: "LevelOne",
      levelTwo: "LevelTwo",
      levelThree: "LevelThree",
      levelFour: "LevelFour",
      levelFive: "LevelFive",
    },
  },
  { additionalProperties: s.json() },
);
