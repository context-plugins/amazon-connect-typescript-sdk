import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operational state of the destination stream. The following are valid values: RUNNING: The
 * stream is associated and healthy. Segment membership events are being published. UNHEALTHY: The
 * stream is associated but events cannot currently be published. See FailureReason for details.
 * STOPPED: The stream is no longer publishing segment membership events.
 */
export const StateAmazonConnectServiceSegmentStreamsApi = {
  Running: "RUNNING",
  Unhealthy: "UNHEALTHY",
  Stopped: "STOPPED",
} as const;
export type StateAmazonConnectServiceSegmentStreamsApi =
  | (typeof StateAmazonConnectServiceSegmentStreamsApi)[keyof typeof StateAmazonConnectServiceSegmentStreamsApi]
  | (string & {});

export const stateAmazonConnectServiceSegmentStreamsApiSchema: EnumSchema<StateAmazonConnectServiceSegmentStreamsApi> =
  s.enumOf<StateAmazonConnectServiceSegmentStreamsApi>(StateAmazonConnectServiceSegmentStreamsApi);
