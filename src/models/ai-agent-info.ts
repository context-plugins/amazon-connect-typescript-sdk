import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aiUseCaseSchema, type AiUseCase } from "./ai-use-case.js";

export type AiAgentInfo = {
  /** The use case or scenario for which the AI agent is involved in the contact */
  aiUseCase?: AiUseCase;
  /**
   * The unique identifier that specifies both the AI agent ID and its version number that was
   * involved in the contact
   */
  aiAgentVersionId?: string;
  /**
   * A boolean flag indicating whether the contact initially handled by this AI agent was escalated
   * to a human agent.
   */
  aiAgentEscalated?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aiAgentInfoSchema: Schema<AiAgentInfo> = s.object<AiAgentInfo>(
  {
    aiUseCase: s.optional(s.lazy(() => aiUseCaseSchema)),
    aiAgentVersionId: s.optional(s.string()),
    aiAgentEscalated: s.optional(s.boolean()),
    _keysMap: {
      aiUseCase: "AiUseCase",
      aiAgentVersionId: "AiAgentVersionId",
      aiAgentEscalated: "AiAgentEscalated",
    },
  },
  { additionalProperties: s.json() },
);
