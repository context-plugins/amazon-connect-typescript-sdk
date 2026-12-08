import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DisconnectOnCustomerExit = {
  Agent: "AGENT",
} as const;
export type DisconnectOnCustomerExit =
  | (typeof DisconnectOnCustomerExit)[keyof typeof DisconnectOnCustomerExit]
  | (string & {});

export const disconnectOnCustomerExitSchema: EnumSchema<DisconnectOnCustomerExit> =
  s.enumOf<DisconnectOnCustomerExit>(DisconnectOnCustomerExit);
