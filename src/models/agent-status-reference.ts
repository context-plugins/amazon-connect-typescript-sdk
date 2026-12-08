import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgentStatusReference = {
  /** The start timestamp of the agent's status. */
  statusStartTimestamp?: Date;
  /** The Amazon Resource Name (ARN) of the agent's status. */
  statusArn?: string;
  /** The name of the agent status. */
  statusName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentStatusReferenceSchema: Schema<AgentStatusReference> = s.object<AgentStatusReference>(
  {
    statusStartTimestamp: s.optional(s.dateTime()),
    statusArn: s.optional(s.string()),
    statusName: s.optional(s.string()),
    _keysMap: {
      statusStartTimestamp: "StatusStartTimestamp",
      statusArn: "StatusArn",
      statusName: "StatusName",
    },
  },
  { additionalProperties: s.json() },
);
