import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hierarchyLevelSchema, type HierarchyLevel } from "./hierarchy-level.js";

export type HierarchyStructure = {
  levelOne?: HierarchyLevel;
  levelTwo?: HierarchyLevel;
  levelThree?: HierarchyLevel;
  levelFour?: HierarchyLevel;
  levelFive?: HierarchyLevel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hierarchyStructureSchema: Schema<HierarchyStructure> = s.object<HierarchyStructure>(
  {
    levelOne: s.optional(s.lazy(() => hierarchyLevelSchema)),
    levelTwo: s.optional(s.lazy(() => hierarchyLevelSchema)),
    levelThree: s.optional(s.lazy(() => hierarchyLevelSchema)),
    levelFour: s.optional(s.lazy(() => hierarchyLevelSchema)),
    levelFive: s.optional(s.lazy(() => hierarchyLevelSchema)),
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
