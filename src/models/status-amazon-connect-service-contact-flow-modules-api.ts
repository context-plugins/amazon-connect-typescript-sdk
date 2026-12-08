import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the flow module. */
export const StatusAmazonConnectServiceContactFlowModulesApi = {
  Published: "PUBLISHED",
  Saved: "SAVED",
} as const;
export type StatusAmazonConnectServiceContactFlowModulesApi =
  | (typeof StatusAmazonConnectServiceContactFlowModulesApi)[keyof typeof StatusAmazonConnectServiceContactFlowModulesApi]
  | (string & {});

export const statusAmazonConnectServiceContactFlowModulesApiSchema: EnumSchema<StatusAmazonConnectServiceContactFlowModulesApi> =
  s.enumOf<StatusAmazonConnectServiceContactFlowModulesApi>(StatusAmazonConnectServiceContactFlowModulesApi);
