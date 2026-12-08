import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AiAgentInput = {
  /** The identifier of the AI agent that participates in the contact. */
  aiAgentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aiAgentInputSchema: Schema<AiAgentInput> = s.object<AiAgentInput>(
  {
    aiAgentId: s.string(),
    _keysMap: {
      aiAgentId: "AiAgentId",
    },
  },
  { additionalProperties: s.json() },
);
