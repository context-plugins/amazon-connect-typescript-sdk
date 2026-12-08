import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  matchTypeSearchableAgentCriteriaStepSchema,
  type MatchTypeSearchableAgentCriteriaStep,
} from "./match-type-searchable-agent-criteria-step.js";

export type SearchableAgentCriteriaStep = {
  /** The identifiers of agents used in preferred agents matching. */
  agentIds?: string[];
  /** The match type combining multiple agent criteria steps. */
  matchType?: MatchTypeSearchableAgentCriteriaStep;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchableAgentCriteriaStepSchema: Schema<SearchableAgentCriteriaStep> =
  s.object<SearchableAgentCriteriaStep>(
    {
      agentIds: s.optional(s.array(s.string())),
      matchType: s.optional(s.lazy(() => matchTypeSearchableAgentCriteriaStepSchema)),
      _keysMap: {
        agentIds: "AgentIds",
        matchType: "MatchType",
      },
    },
    { additionalProperties: s.json() },
  );
