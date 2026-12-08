import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The subscription status of the segment. The following are valid values: STARTING: The segment is
 * being prepared to publish membership events. RUNNING: The segment is actively publishing
 * membership events to the stream. STOPPED: The segment has stopped publishing membership events.
 * FAILED: The segment failed to publish membership events.
 */
export const StatusAmazonConnectServiceSegmentStreamsApi = {
  Starting: "STARTING",
  Running: "RUNNING",
  Stopped: "STOPPED",
  Failed: "FAILED",
} as const;
export type StatusAmazonConnectServiceSegmentStreamsApi =
  | (typeof StatusAmazonConnectServiceSegmentStreamsApi)[keyof typeof StatusAmazonConnectServiceSegmentStreamsApi]
  | (string & {});

export const statusAmazonConnectServiceSegmentStreamsApiSchema: EnumSchema<StatusAmazonConnectServiceSegmentStreamsApi> =
  s.enumOf<StatusAmazonConnectServiceSegmentStreamsApi>(StatusAmazonConnectServiceSegmentStreamsApi);
