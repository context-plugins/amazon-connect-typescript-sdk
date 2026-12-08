import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  searchableAgentCriteriaStepSchema,
  type SearchableAgentCriteriaStep,
} from "./searchable-agent-criteria-step.js";

export type SearchableRoutingCriteriaStep = {
  agentCriteria?: SearchableAgentCriteriaStep;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchableRoutingCriteriaStepSchema: Schema<SearchableRoutingCriteriaStep> =
  s.object<SearchableRoutingCriteriaStep>(
    {
      agentCriteria: s.optional(s.lazy(() => searchableAgentCriteriaStepSchema)),
      _keysMap: {
        agentCriteria: "AgentCriteria",
      },
    },
    { additionalProperties: s.json() },
  );
