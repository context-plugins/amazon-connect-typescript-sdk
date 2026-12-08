import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAgentStatusResponse = {
  /** The Amazon Resource Name (ARN) of the agent status. */
  agentStatusArn?: string;
  /** The identifier of the agent status. */
  agentStatusId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAgentStatusResponseSchema: Schema<CreateAgentStatusResponse> =
  s.object<CreateAgentStatusResponse>(
    {
      agentStatusArn: s.optional(s.string()),
      agentStatusId: s.optional(s.string()),
      _keysMap: {
        agentStatusArn: "AgentStatusARN",
        agentStatusId: "AgentStatusId",
      },
    },
    { additionalProperties: s.json() },
  );
