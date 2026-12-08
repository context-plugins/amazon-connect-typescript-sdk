import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the status. */
export const StateAgentStatusRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateAgentStatusRequest =
  | (typeof StateAgentStatusRequest)[keyof typeof StateAgentStatusRequest]
  | (string & {});

export const stateAgentStatusRequestSchema: EnumSchema<StateAgentStatusRequest> =
  s.enumOf<StateAgentStatusRequest>(StateAgentStatusRequest);
