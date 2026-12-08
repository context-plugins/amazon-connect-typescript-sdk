import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentsCriteriaSchema, type AgentsCriteria } from "./agents-criteria.js";

export type MatchCriteria = {
  agentsCriteria?: AgentsCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchCriteriaSchema: Schema<MatchCriteria> = s.object<MatchCriteria>(
  {
    agentsCriteria: s.optional(s.lazy(() => agentsCriteriaSchema)),
    _keysMap: {
      agentsCriteria: "AgentsCriteria",
    },
  },
  { additionalProperties: s.json() },
);
