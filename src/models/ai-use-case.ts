import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The use case or scenario for which the AI agent is involved in the contact */
export const AiUseCase = {
  AgentAssistance: "AgentAssistance",
  SelfService: "SelfService",
} as const;
export type AiUseCase = (typeof AiUseCase)[keyof typeof AiUseCase] | (string & {});

export const aiUseCaseSchema: EnumSchema<AiUseCase> = s.enumOf<AiUseCase>(AiUseCase);
