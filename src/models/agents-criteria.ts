import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgentsCriteria = {
  /** An object to specify a list of agents, by user ID. */
  agentIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentsCriteriaSchema: Schema<AgentsCriteria> = s.object<AgentsCriteria>(
  {
    agentIds: s.optional(s.array(s.string())),
    _keysMap: {
      agentIds: "AgentIds",
    },
  },
  { additionalProperties: s.json() },
);
