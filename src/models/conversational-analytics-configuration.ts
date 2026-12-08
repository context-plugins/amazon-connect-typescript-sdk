import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactLensChannelConfigurationSchema,
  type ContactLensChannelConfiguration,
} from "./contact-lens-channel-configuration.js";
import {
  contactLensRedactionConfigurationSchema,
  type ContactLensRedactionConfiguration,
} from "./contact-lens-redaction-configuration.js";
import {
  contactLensSentimentConfigurationSchema,
  type ContactLensSentimentConfiguration,
} from "./contact-lens-sentiment-configuration.js";
import {
  contactLensSummaryConfigurationSchema,
  type ContactLensSummaryConfiguration,
} from "./contact-lens-summary-configuration.js";

export type ConversationalAnalyticsConfiguration = {
  /** Specifies whether conversational analytics is enabled for the contact. */
  enabled?: boolean;
  /**
   * The language locale that conversational analytics uses to analyze the contact (for example,
   * en-US).
   */
  languageLocale?: string;
  /**
   * The language locales that conversational analytics uses to analyze the contact (for example,
   * en-US and es-ES).
   */
  languageLocales?: string[];
  channelConfiguration?: ContactLensChannelConfiguration;
  redactionConfiguration?: ContactLensRedactionConfiguration;
  summaryConfiguration?: ContactLensSummaryConfiguration;
  sentimentConfiguration?: ContactLensSentimentConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationalAnalyticsConfigurationSchema: Schema<ConversationalAnalyticsConfiguration> =
  s.object<ConversationalAnalyticsConfiguration>(
    {
      enabled: s.optional(s.boolean()),
      languageLocale: s.optional(s.string()),
      languageLocales: s.optional(s.array(s.string())),
      channelConfiguration: s.optional(s.lazy(() => contactLensChannelConfigurationSchema)),
      redactionConfiguration: s.optional(s.lazy(() => contactLensRedactionConfigurationSchema)),
      summaryConfiguration: s.optional(s.lazy(() => contactLensSummaryConfigurationSchema)),
      sentimentConfiguration: s.optional(s.lazy(() => contactLensSentimentConfigurationSchema)),
      _keysMap: {
        enabled: "Enabled",
        languageLocale: "LanguageLocale",
        languageLocales: "LanguageLocales",
        channelConfiguration: "ChannelConfiguration",
        redactionConfiguration: "RedactionConfiguration",
        summaryConfiguration: "SummaryConfiguration",
        sentimentConfiguration: "SentimentConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
