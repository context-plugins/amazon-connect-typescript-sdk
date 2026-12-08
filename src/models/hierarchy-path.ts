import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hierarchyGroupSummarySchema, type HierarchyGroupSummary } from "./hierarchy-group-summary.js";

export type HierarchyPath = {
  levelOne?: HierarchyGroupSummary;
  levelTwo?: HierarchyGroupSummary;
  levelThree?: HierarchyGroupSummary;
  levelFour?: HierarchyGroupSummary;
  levelFive?: HierarchyGroupSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hierarchyPathSchema: Schema<HierarchyPath> = s.object<HierarchyPath>(
  {
    levelOne: s.optional(s.lazy(() => hierarchyGroupSummarySchema)),
    levelTwo: s.optional(s.lazy(() => hierarchyGroupSummarySchema)),
    levelThree: s.optional(s.lazy(() => hierarchyGroupSummarySchema)),
    levelFour: s.optional(s.lazy(() => hierarchyGroupSummarySchema)),
    levelFive: s.optional(s.lazy(() => hierarchyGroupSummarySchema)),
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
