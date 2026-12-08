import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hierarchyLevelUpdateSchema, type HierarchyLevelUpdate } from "./hierarchy-level-update.js";

export type HierarchyStructureUpdate = {
  levelOne?: HierarchyLevelUpdate;
  levelTwo?: HierarchyLevelUpdate;
  levelThree?: HierarchyLevelUpdate;
  levelFour?: HierarchyLevelUpdate;
  levelFive?: HierarchyLevelUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hierarchyStructureUpdateSchema: Schema<HierarchyStructureUpdate> =
  s.object<HierarchyStructureUpdate>(
    {
      levelOne: s.optional(s.lazy(() => hierarchyLevelUpdateSchema)),
      levelTwo: s.optional(s.lazy(() => hierarchyLevelUpdateSchema)),
      levelThree: s.optional(s.lazy(() => hierarchyLevelUpdateSchema)),
      levelFour: s.optional(s.lazy(() => hierarchyLevelUpdateSchema)),
      levelFive: s.optional(s.lazy(() => hierarchyLevelUpdateSchema)),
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
