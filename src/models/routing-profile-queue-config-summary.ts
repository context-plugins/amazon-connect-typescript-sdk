import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelAmazonConnectServiceQueuesApiSchema,
  type ChannelAmazonConnectServiceQueuesApi,
} from "./channel-amazon-connect-service-queues-api.js";

export type RoutingProfileQueueConfigSummary = {
  /** The identifier for the queue. */
  queueId: string;
  /** The Amazon Resource Name (ARN) of the queue. */
  queueArn: string;
  /** The name of the queue. */
  queueName: string;
  /**
   * The order in which contacts are to be handled for the queue. For more information, see Queues:
   * priority and delay.
   */
  priority: number;
  /**
   * The delay, in seconds, that a contact should be in the queue before they are routed to an
   * available agent. For more information, see Queues: priority and delay in the Connect Customer
   * Administrator Guide.
   */
  delay: number;
  /** The channels this queue supports. */
  channel: ChannelAmazonConnectServiceQueuesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingProfileQueueConfigSummarySchema: Schema<RoutingProfileQueueConfigSummary> =
  s.object<RoutingProfileQueueConfigSummary>(
    {
      queueId: s.string(),
      queueArn: s.string(),
      queueName: s.string(),
      priority: s.int(),
      delay: s.int(),
      channel: channelAmazonConnectServiceQueuesApiSchema,
      _keysMap: {
        queueId: "QueueId",
        queueArn: "QueueArn",
        queueName: "QueueName",
        priority: "Priority",
        delay: "Delay",
        channel: "Channel",
      },
    },
    { additionalProperties: s.json() },
  );
