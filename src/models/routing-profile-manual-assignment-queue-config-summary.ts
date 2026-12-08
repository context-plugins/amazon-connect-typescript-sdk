import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelRoutingProfileManualAssignmentQueueConfigSummarySchema,
  type ChannelRoutingProfileManualAssignmentQueueConfigSummary,
} from "./channel-routing-profile-manual-assignment-queue-config-summary.js";

export type RoutingProfileManualAssignmentQueueConfigSummary = {
  /** The identifier for the queue. */
  queueId: string;
  /** The Amazon Resource Name (ARN) of the queue. */
  queueArn: string;
  /** The name of the queue. */
  queueName: string;
  /**
   * The channels this queue supports. Valid Values: CHAT | TASK | EMAIL VOICE is not supported. The
   * information shown below is incorrect. We're working to correct it.
   */
  channel: ChannelRoutingProfileManualAssignmentQueueConfigSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingProfileManualAssignmentQueueConfigSummarySchema: Schema<RoutingProfileManualAssignmentQueueConfigSummary> =
  s.object<RoutingProfileManualAssignmentQueueConfigSummary>(
    {
      queueId: s.string(),
      queueArn: s.string(),
      queueName: s.string(),
      channel: channelRoutingProfileManualAssignmentQueueConfigSummarySchema,
      _keysMap: {
        queueId: "QueueId",
        queueArn: "QueueArn",
        queueName: "QueueName",
        channel: "Channel",
      },
    },
    { additionalProperties: s.json() },
  );
