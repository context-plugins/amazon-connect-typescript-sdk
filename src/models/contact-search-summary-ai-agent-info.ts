import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aiUseCaseContactSearchSummaryAiAgentInfoSchema,
  type AiUseCaseContactSearchSummaryAiAgentInfo,
} from "./ai-use-case-contact-search-summary-ai-agent-info.js";

export type ContactSearchSummaryAiAgentInfo = {
  /**
   * The unique identifier that specifies both the AI agent ID and its version number that was
   * involved in the contact.
   */
  aiAgentVersionId?: string;
  /**
   * A boolean flag indicating whether the contact initially handled by this AI agent was escalated
   * to a human agent.
   */
  aiAgentEscalated?: boolean;
  /**
   * The use case or scenario for which the AI agent is involved in the contact. Valid values are
   * AgentAssistance and SelfService.
   */
  aiUseCase?: AiUseCaseContactSearchSummaryAiAgentInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactSearchSummaryAiAgentInfoSchema: Schema<ContactSearchSummaryAiAgentInfo> =
  s.object<ContactSearchSummaryAiAgentInfo>(
    {
      aiAgentVersionId: s.optional(s.string()),
      aiAgentEscalated: s.optional(s.boolean()),
      aiUseCase: s.optional(s.lazy(() => aiUseCaseContactSearchSummaryAiAgentInfoSchema)),
      _keysMap: {
        aiAgentVersionId: "AiAgentVersionId",
        aiAgentEscalated: "AiAgentEscalated",
        aiUseCase: "AiUseCase",
      },
    },
    { additionalProperties: s.json() },
  );
