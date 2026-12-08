import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduleConfigurationSchema, type ScheduleConfiguration } from "./schedule-configuration.js";
import {
  statusAmazonConnectServiceSubscriptionsApiSchema,
  type StatusAmazonConnectServiceSubscriptionsApi,
} from "./status-amazon-connect-service-subscriptions-api.js";

export type PutSegmentSubscriptionResponse = {
  /**
   * The current lifecycle status of the subscription. The following are valid values: STARTING:
   * Initial snapshot is in progress. RUNNING: Notifications are active and running. STOPPED:
   * Notifications have been stopped. FAILED: Notifications failed (for example, the Amazon Kinesis
   * data stream became inaccessible).
   */
  status?: StatusAmazonConnectServiceSubscriptionsApi;
  scheduleConfiguration?: ScheduleConfiguration;
  /** The timestamp of when the subscription was started. */
  startedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putSegmentSubscriptionResponseSchema: Schema<PutSegmentSubscriptionResponse> =
  s.object<PutSegmentSubscriptionResponse>(
    {
      status: s.optional(s.lazy(() => statusAmazonConnectServiceSubscriptionsApiSchema)),
      scheduleConfiguration: s.optional(s.lazy(() => scheduleConfigurationSchema)),
      startedAt: s.optional(s.dateTime()),
      _keysMap: {
        status: "Status",
        scheduleConfiguration: "ScheduleConfiguration",
        startedAt: "StartedAt",
      },
    },
    { additionalProperties: s.json() },
  );
