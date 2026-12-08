import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyticsConfigurationSchema, type AnalyticsConfiguration } from "./analytics-configuration.js";
import {
  analyticsModeContactStartConversationalAnalyticsJobRequestSchema,
  type AnalyticsModeContactStartConversationalAnalyticsJobRequest,
} from "./analytics-mode-contact-start-conversational-analytics-job-request.js";

export type ContactStartConversationalAnalyticsJobRequest = {
  /** The analytics modes to run for the contact. Valid values: PostContact. */
  analyticsModes: AnalyticsModeContactStartConversationalAnalyticsJobRequest[];
  analyticsConfiguration: AnalyticsConfiguration;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactStartConversationalAnalyticsJobRequestSchema: Schema<ContactStartConversationalAnalyticsJobRequest> =
  s.object<ContactStartConversationalAnalyticsJobRequest>(
    {
      analyticsModes: s.array(s.lazy(() => analyticsModeContactStartConversationalAnalyticsJobRequestSchema)),
      analyticsConfiguration: analyticsConfigurationSchema,
      clientToken: s.optional(s.string()),
      _keysMap: {
        analyticsModes: "AnalyticsModes",
        analyticsConfiguration: "AnalyticsConfiguration",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
