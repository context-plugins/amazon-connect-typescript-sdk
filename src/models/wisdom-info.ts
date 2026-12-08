import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aiAgentInfoSchema, type AiAgentInfo } from "./ai-agent-info.js";

export type WisdomInfo = {
  /** The Amazon Resource Name (ARN) of the Wisdom session. */
  sessionArn?: string;
  /** The array of AI agents involved in the contact. */
  aiAgents?: AiAgentInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wisdomInfoSchema: Schema<WisdomInfo> = s.object<WisdomInfo>(
  {
    sessionArn: s.optional(s.string()),
    aiAgents: s.optional(s.array(s.lazy(() => aiAgentInfoSchema))),
    _keysMap: {
      sessionArn: "SessionArn",
      aiAgents: "AiAgents",
    },
  },
  { additionalProperties: s.json() },
);
