import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of enabling the Kinesis stream as a destination for export. */
export const StatusAmazonConnectServiceEventStreamsApi = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
} as const;
export type StatusAmazonConnectServiceEventStreamsApi =
  | (typeof StatusAmazonConnectServiceEventStreamsApi)[keyof typeof StatusAmazonConnectServiceEventStreamsApi]
  | (string & {});

export const statusAmazonConnectServiceEventStreamsApiSchema: EnumSchema<StatusAmazonConnectServiceEventStreamsApi> =
  s.enumOf<StatusAmazonConnectServiceEventStreamsApi>(StatusAmazonConnectServiceEventStreamsApi);
