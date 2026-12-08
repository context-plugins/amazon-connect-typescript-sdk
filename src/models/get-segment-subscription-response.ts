import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduleConfigurationSchema, type ScheduleConfiguration } from "./schedule-configuration.js";
import { scheduledExecutionsSchema, type ScheduledExecutions } from "./scheduled-executions.js";
import {
  statusAmazonConnectServiceSubscriptionsApiSchema,
  type StatusAmazonConnectServiceSubscriptionsApi,
} from "./status-amazon-connect-service-subscriptions-api.js";

export type GetSegmentSubscriptionResponse = {
  /**
   * The current lifecycle status of the subscription. The following are valid values: STARTING:
   * Initial snapshot is in progress. RUNNING: Notifications are active and running. STOPPED:
   * Notifications have been stopped. FAILED: Notifications failed (for example, the Amazon Kinesis
   * data stream became inaccessible).
   */
  status?: StatusAmazonConnectServiceSubscriptionsApi;
  /** A status message providing additional context, such as a failure reason. */
  message?: string;
  scheduleConfiguration?: ScheduleConfiguration;
  scheduledExecutions?: ScheduledExecutions;
  /** The timestamp of when the subscription was first started. */
  startedAt?: Date;
  /** The timestamp of the most recent configuration change. */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSegmentSubscriptionResponseSchema: Schema<GetSegmentSubscriptionResponse> =
  s.object<GetSegmentSubscriptionResponse>(
    {
      status: s.optional(s.lazy(() => statusAmazonConnectServiceSubscriptionsApiSchema)),
      message: s.optional(s.string()),
      scheduleConfiguration: s.optional(s.lazy(() => scheduleConfigurationSchema)),
      scheduledExecutions: s.optional(s.lazy(() => scheduledExecutionsSchema)),
      startedAt: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
      _keysMap: {
        status: "Status",
        message: "Message",
        scheduleConfiguration: "ScheduleConfiguration",
        scheduledExecutions: "ScheduledExecutions",
        startedAt: "StartedAt",
        lastUpdatedAt: "LastUpdatedAt",
      },
    },
    { additionalProperties: s.json() },
  );
