import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactAnalysisReferenceStateSchema,
  type ContactAnalysisReferenceState,
} from "./contact-analysis-reference-state.js";
import {
  conversationalAnalyticsConfigurationSchema,
  type ConversationalAnalyticsConfiguration,
} from "./conversational-analytics-configuration.js";

export type ConversationalAnalytics = {
  configuration?: ConversationalAnalyticsConfiguration;
  contactAnalysisReferenceState?: ContactAnalysisReferenceState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationalAnalyticsSchema: Schema<ConversationalAnalytics> =
  s.object<ConversationalAnalytics>(
    {
      configuration: s.optional(s.lazy(() => conversationalAnalyticsConfigurationSchema)),
      contactAnalysisReferenceState: s.optional(s.lazy(() => contactAnalysisReferenceStateSchema)),
      _keysMap: {
        configuration: "Configuration",
        contactAnalysisReferenceState: "ContactAnalysisReferenceState",
      },
    },
    { additionalProperties: s.json() },
  );
