import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of flow. */
export const StateAmazonConnectServiceContactFlowsApi = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
} as const;
export type StateAmazonConnectServiceContactFlowsApi =
  | (typeof StateAmazonConnectServiceContactFlowsApi)[keyof typeof StateAmazonConnectServiceContactFlowsApi]
  | (string & {});

export const stateAmazonConnectServiceContactFlowsApiSchema: EnumSchema<StateAmazonConnectServiceContactFlowsApi> =
  s.enumOf<StateAmazonConnectServiceContactFlowsApi>(StateAmazonConnectServiceContactFlowsApi);
