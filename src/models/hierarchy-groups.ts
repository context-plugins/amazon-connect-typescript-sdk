import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentHierarchyGroupSchema, type AgentHierarchyGroup } from "./agent-hierarchy-group.js";

export type HierarchyGroups = {
  level1?: AgentHierarchyGroup;
  level2?: AgentHierarchyGroup;
  level3?: AgentHierarchyGroup;
  level4?: AgentHierarchyGroup;
  level5?: AgentHierarchyGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hierarchyGroupsSchema: Schema<HierarchyGroups> = s.object<HierarchyGroups>(
  {
    level1: s.optional(s.lazy(() => agentHierarchyGroupSchema)),
    level2: s.optional(s.lazy(() => agentHierarchyGroupSchema)),
    level3: s.optional(s.lazy(() => agentHierarchyGroupSchema)),
    level4: s.optional(s.lazy(() => agentHierarchyGroupSchema)),
    level5: s.optional(s.lazy(() => agentHierarchyGroupSchema)),
    _keysMap: {
      level1: "Level1",
      level2: "Level2",
      level3: "Level3",
      level4: "Level4",
      level5: "Level5",
    },
  },
  { additionalProperties: s.json() },
);
