import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Denotes the class of traffic. Only the CAMPAIGN traffic type is supported. */
export const TrafficTypeAmazonConnectServiceOperationsApi = {
  General: "GENERAL",
  Campaign: "CAMPAIGN",
} as const;
export type TrafficTypeAmazonConnectServiceOperationsApi =
  | (typeof TrafficTypeAmazonConnectServiceOperationsApi)[keyof typeof TrafficTypeAmazonConnectServiceOperationsApi]
  | (string & {});

export const trafficTypeAmazonConnectServiceOperationsApiSchema: EnumSchema<TrafficTypeAmazonConnectServiceOperationsApi> =
  s.enumOf<TrafficTypeAmazonConnectServiceOperationsApi>(TrafficTypeAmazonConnectServiceOperationsApi);
