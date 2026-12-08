import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgentHierarchyGroups = {
  /** The identifiers for level 1 hierarchy groups. */
  l1Ids?: string[];
  /** The identifiers for level 2 hierarchy groups. */
  l2Ids?: string[];
  /** The identifiers for level 3 hierarchy groups. */
  l3Ids?: string[];
  /** The identifiers for level 4 hierarchy groups. */
  l4Ids?: string[];
  /** The identifiers for level 5 hierarchy groups. */
  l5Ids?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentHierarchyGroupsSchema: Schema<AgentHierarchyGroups> = s.object<AgentHierarchyGroups>(
  {
    l1Ids: s.optional(s.array(s.string())),
    l2Ids: s.optional(s.array(s.string())),
    l3Ids: s.optional(s.array(s.string())),
    l4Ids: s.optional(s.array(s.string())),
    l5Ids: s.optional(s.array(s.string())),
    _keysMap: {
      l1Ids: "L1Ids",
      l2Ids: "L2Ids",
      l3Ids: "L3Ids",
      l4Ids: "L4Ids",
      l5Ids: "L5Ids",
    },
  },
  { additionalProperties: s.json() },
);
