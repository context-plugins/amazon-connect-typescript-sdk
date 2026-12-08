import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current lifecycle status of the subscription. The following are valid values: STARTING:
 * Initial snapshot is in progress. RUNNING: Notifications are active and running. STOPPED:
 * Notifications have been stopped. FAILED: Notifications failed (for example, the Amazon Kinesis
 * data stream became inaccessible).
 */
export const StatusAmazonConnectServiceSubscriptionsApi = {
  Starting: "STARTING",
  Running: "RUNNING",
  Stopped: "STOPPED",
  Failed: "FAILED",
} as const;
export type StatusAmazonConnectServiceSubscriptionsApi =
  | (typeof StatusAmazonConnectServiceSubscriptionsApi)[keyof typeof StatusAmazonConnectServiceSubscriptionsApi]
  | (string & {});

export const statusAmazonConnectServiceSubscriptionsApiSchema: EnumSchema<StatusAmazonConnectServiceSubscriptionsApi> =
  s.enumOf<StatusAmazonConnectServiceSubscriptionsApi>(StatusAmazonConnectServiceSubscriptionsApi);
