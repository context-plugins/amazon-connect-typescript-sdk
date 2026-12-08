import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the transition. */
export const StateAmazonConnectServiceContactsApi = {
  Initial: "INITIAL",
  Connected: "CONNECTED",
  Disconnected: "DISCONNECTED",
  Missed: "MISSED",
} as const;
export type StateAmazonConnectServiceContactsApi =
  | (typeof StateAmazonConnectServiceContactsApi)[keyof typeof StateAmazonConnectServiceContactsApi]
  | (string & {});

export const stateAmazonConnectServiceContactsApiSchema: EnumSchema<StateAmazonConnectServiceContactsApi> =
  s.enumOf<StateAmazonConnectServiceContactsApi>(StateAmazonConnectServiceContactsApi);
