import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of flow module. */
export const StateAmazonConnectServiceContactFlowModulesApi = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
} as const;
export type StateAmazonConnectServiceContactFlowModulesApi =
  | (typeof StateAmazonConnectServiceContactFlowModulesApi)[keyof typeof StateAmazonConnectServiceContactFlowModulesApi]
  | (string & {});

export const stateAmazonConnectServiceContactFlowModulesApiSchema: EnumSchema<StateAmazonConnectServiceContactFlowModulesApi> =
  s.enumOf<StateAmazonConnectServiceContactFlowModulesApi>(StateAmazonConnectServiceContactFlowModulesApi);
