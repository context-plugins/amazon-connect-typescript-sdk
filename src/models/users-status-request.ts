import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UsersStatusRequest = {
  /** The identifier of the agent status. */
  agentStatusId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersStatusRequestSchema: Schema<UsersStatusRequest> = s.object<UsersStatusRequest>(
  {
    agentStatusId: s.string(),
    _keysMap: {
      agentStatusId: "AgentStatusId",
    },
  },
  { additionalProperties: s.json() },
);
