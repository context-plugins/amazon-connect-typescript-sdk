import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operational state of destination stream for export. */
export const StateAmazonConnectServiceEventStreamsApi = {
  Running: "RUNNING",
  Stopped: "STOPPED",
} as const;
export type StateAmazonConnectServiceEventStreamsApi =
  | (typeof StateAmazonConnectServiceEventStreamsApi)[keyof typeof StateAmazonConnectServiceEventStreamsApi]
  | (string & {});

export const stateAmazonConnectServiceEventStreamsApiSchema: EnumSchema<StateAmazonConnectServiceEventStreamsApi> =
  s.enumOf<StateAmazonConnectServiceEventStreamsApi>(StateAmazonConnectServiceEventStreamsApi);
