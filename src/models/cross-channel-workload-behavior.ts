import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelWorkloadBehaviorTypeSchema,
  type ChannelWorkloadBehaviorType,
} from "./channel-workload-behavior-type.js";

export type CrossChannelWorkloadBehavior = {
  /**
   * Specifies the routing behavior for an agent handling their current channel and workload type.
   */
  channelWorkloadBehaviorType?: ChannelWorkloadBehaviorType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crossChannelWorkloadBehaviorSchema: Schema<CrossChannelWorkloadBehavior> =
  s.object<CrossChannelWorkloadBehavior>(
    {
      channelWorkloadBehaviorType: s.optional(s.lazy(() => channelWorkloadBehaviorTypeSchema)),
      _keysMap: {
        channelWorkloadBehaviorType: "ChannelWorkloadBehaviorType",
      },
    },
    { additionalProperties: s.json() },
  );
