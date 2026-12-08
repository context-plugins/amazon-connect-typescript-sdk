import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The use case or scenario for which the AI agent is involved in the contact. Valid values are
 * AgentAssistance and SelfService.
 */
export const AiUseCaseContactSearchSummaryAiAgentInfo = {
  AgentAssistance: "AgentAssistance",
  SelfService: "SelfService",
} as const;
export type AiUseCaseContactSearchSummaryAiAgentInfo =
  | (typeof AiUseCaseContactSearchSummaryAiAgentInfo)[keyof typeof AiUseCaseContactSearchSummaryAiAgentInfo]
  | (string & {});

export const aiUseCaseContactSearchSummaryAiAgentInfoSchema: EnumSchema<AiUseCaseContactSearchSummaryAiAgentInfo> =
  s.enumOf<AiUseCaseContactSearchSummaryAiAgentInfo>(AiUseCaseContactSearchSummaryAiAgentInfo);
