import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { languageConfigurationSchema, type LanguageConfiguration } from "./language-configuration.js";
import { redactionConfigurationSchema, type RedactionConfiguration } from "./redaction-configuration.js";
import { rulesConfigurationSchema, type RulesConfiguration } from "./rules-configuration.js";
import { sentimentConfigurationSchema, type SentimentConfiguration } from "./sentiment-configuration.js";
import { summaryConfigurationSchema, type SummaryConfiguration } from "./summary-configuration.js";

export type AnalyticsConfiguration = {
  languageConfiguration: LanguageConfiguration;
  redactionConfiguration: RedactionConfiguration;
  sentimentConfiguration: SentimentConfiguration;
  summaryConfiguration: SummaryConfiguration;
  rulesConfiguration: RulesConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsConfigurationSchema: Schema<AnalyticsConfiguration> = s.object<AnalyticsConfiguration>(
  {
    languageConfiguration: languageConfigurationSchema,
    redactionConfiguration: redactionConfigurationSchema,
    sentimentConfiguration: sentimentConfigurationSchema,
    summaryConfiguration: summaryConfigurationSchema,
    rulesConfiguration: rulesConfigurationSchema,
    _keysMap: {
      languageConfiguration: "LanguageConfiguration",
      redactionConfiguration: "RedactionConfiguration",
      sentimentConfiguration: "SentimentConfiguration",
      summaryConfiguration: "SummaryConfiguration",
      rulesConfiguration: "RulesConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
