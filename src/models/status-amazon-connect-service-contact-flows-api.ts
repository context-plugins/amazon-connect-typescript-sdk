import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the flow. */
export const StatusAmazonConnectServiceContactFlowsApi = {
  Published: "PUBLISHED",
  Saved: "SAVED",
} as const;
export type StatusAmazonConnectServiceContactFlowsApi =
  | (typeof StatusAmazonConnectServiceContactFlowsApi)[keyof typeof StatusAmazonConnectServiceContactFlowsApi]
  | (string & {});

export const statusAmazonConnectServiceContactFlowsApiSchema: EnumSchema<StatusAmazonConnectServiceContactFlowsApi> =
  s.enumOf<StatusAmazonConnectServiceContactFlowsApi>(StatusAmazonConnectServiceContactFlowsApi);
