import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelRoutingProfileQueueReferenceSchema,
  type ChannelRoutingProfileQueueReference,
} from "./channel-routing-profile-queue-reference.js";

export type RoutingProfileQueueReference = {
  /** The identifier for the queue. */
  queueId: string;
  /** The channels agents can handle in the Contact Control Panel (CCP) for this routing profile. */
  channel: ChannelRoutingProfileQueueReference;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingProfileQueueReferenceSchema: Schema<RoutingProfileQueueReference> =
  s.object<RoutingProfileQueueReference>(
    {
      queueId: s.string(),
      channel: channelRoutingProfileQueueReferenceSchema,
      _keysMap: {
        queueId: "QueueId",
        channel: "Channel",
      },
    },
    { additionalProperties: s.json() },
  );
