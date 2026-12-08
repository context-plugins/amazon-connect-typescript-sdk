import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateAgentStatusRequestSchema, type StateAgentStatusRequest } from "./state-agent-status-request.js";

export type AgentStatusRequest = {
  /** The name of the status. */
  name: string;
  /** The description of the status. */
  description?: string;
  /** The state of the status. */
  state: StateAgentStatusRequest;
  /** The display order of the status. */
  displayOrder?: number;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentStatusRequestSchema: Schema<AgentStatusRequest> = s.object<AgentStatusRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    state: stateAgentStatusRequestSchema,
    displayOrder: s.optional(s.int()),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      description: "Description",
      state: "State",
      displayOrder: "DisplayOrder",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
