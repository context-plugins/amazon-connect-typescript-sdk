import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgentStatusIdentifier = {
  /** The Amazon Resource Name (ARN) of the agent status. */
  arn?: string;
  /** The identifier of the agent status. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentStatusIdentifierSchema: Schema<AgentStatusIdentifier> = s.object<AgentStatusIdentifier>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      id: "Id",
    },
  },
  { additionalProperties: s.json() },
);
