import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The use case or scenario for which the AI agent is involved in the contact. */
export const AiUseCaseAiAgentSearchCriteria = {
  AgentAssistance: "AgentAssistance",
  SelfService: "SelfService",
} as const;
export type AiUseCaseAiAgentSearchCriteria =
  | (typeof AiUseCaseAiAgentSearchCriteria)[keyof typeof AiUseCaseAiAgentSearchCriteria]
  | (string & {});

export const aiUseCaseAiAgentSearchCriteriaSchema: EnumSchema<AiUseCaseAiAgentSearchCriteria> =
  s.enumOf<AiUseCaseAiAgentSearchCriteria>(AiUseCaseAiAgentSearchCriteria);
