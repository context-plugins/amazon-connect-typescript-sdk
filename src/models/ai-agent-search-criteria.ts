import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aiUseCaseAiAgentSearchCriteriaSchema,
  type AiUseCaseAiAgentSearchCriteria,
} from "./ai-use-case-ai-agent-search-criteria.js";

export type AiAgentSearchCriteria = {
  /** ID of the AI Agent that was involved in the contact. */
  id?: string;
  /**
   * Version of the AI agent that was involved in the contact. ID is required if VersionNumber is
   * passed.
   */
  versionNumber?: number;
  /**
   * A boolean flag indicating whether the contact initially handled by this AI agent was escalated
   * to a human agent.
   */
  aiAgentEscalated?: boolean;
  /** The use case or scenario for which the AI agent is involved in the contact. */
  aiUseCase?: AiUseCaseAiAgentSearchCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aiAgentSearchCriteriaSchema: Schema<AiAgentSearchCriteria> = s.object<AiAgentSearchCriteria>(
  {
    id: s.optional(s.string()),
    versionNumber: s.optional(s.int()),
    aiAgentEscalated: s.optional(s.boolean()),
    aiUseCase: s.optional(s.lazy(() => aiUseCaseAiAgentSearchCriteriaSchema)),
    _keysMap: {
      id: "Id",
      versionNumber: "VersionNumber",
      aiAgentEscalated: "AiAgentEscalated",
      aiUseCase: "AiUseCase",
    },
  },
  { additionalProperties: s.json() },
);
