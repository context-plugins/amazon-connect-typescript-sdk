import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aiAgentSearchCriteriaSchema, type AiAgentSearchCriteria } from "./ai-agent-search-criteria.js";

export type AiAgentsCriteria = {
  /** The list of criteria based on AI Agent metadata. */
  criteria?: AiAgentSearchCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aiAgentsCriteriaSchema: Schema<AiAgentsCriteria> = s.object<AiAgentsCriteria>(
  {
    criteria: s.optional(s.array(s.lazy(() => aiAgentSearchCriteriaSchema))),
    _keysMap: {
      criteria: "Criteria",
    },
  },
  { additionalProperties: s.json() },
);
