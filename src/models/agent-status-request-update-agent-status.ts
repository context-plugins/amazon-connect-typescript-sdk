import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";

export type AgentStatusRequestUpdateAgentStatus = {
  /** The name of the agent status. */
  name?: string;
  /** The description of the agent status. */
  description?: string;
  /** The state of the agent status. */
  state?: State;
  /** The display order of the agent status. */
  displayOrder?: number;
  /** A number indicating the reset order of the agent status. */
  resetOrderNumber?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentStatusRequestUpdateAgentStatusSchema: Schema<AgentStatusRequestUpdateAgentStatus> =
  s.object<AgentStatusRequestUpdateAgentStatus>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateSchema)),
      displayOrder: s.optional(s.int()),
      resetOrderNumber: s.optional(s.boolean()),
      _keysMap: {
        name: "Name",
        description: "Description",
        state: "State",
        displayOrder: "DisplayOrder",
        resetOrderNumber: "ResetOrderNumber",
      },
    },
    { additionalProperties: s.json() },
  );
