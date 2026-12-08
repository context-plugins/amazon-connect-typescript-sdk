import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactMetricInfoSchema, type ContactMetricInfo } from "./contact-metric-info.js";

export type MetricsContactRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /** The identifier of the contact in this instance of Connect Customer. */
  contactId: string;
  /**
   * A list of contact level metrics to retrieve.Supported metrics include POSITION_IN_QUEUE (the
   * contact's current position in the queue) and ESTIMATED_WAIT_TIME (the predicted time in seconds
   * until the contact is connected to an agent)
   */
  metrics: ContactMetricInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricsContactRequestSchema: Schema<MetricsContactRequest> = s.object<MetricsContactRequest>(
  {
    instanceId: s.string(),
    contactId: s.string(),
    metrics: s.array(s.lazy(() => contactMetricInfoSchema)),
    _keysMap: {
      instanceId: "InstanceId",
      contactId: "ContactId",
      metrics: "Metrics",
    },
  },
  { additionalProperties: s.json() },
);
