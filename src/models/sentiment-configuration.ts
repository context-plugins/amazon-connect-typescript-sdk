import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  behaviorSentimentConfigurationSchema,
  type BehaviorSentimentConfiguration,
} from "./behavior-sentiment-configuration.js";

export type SentimentConfiguration = {
  /**
   * Controls whether sentiment analysis is applied to the analytics output. Valid values: Enable |
   * Disable.
   */
  behavior: BehaviorSentimentConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sentimentConfigurationSchema: Schema<SentimentConfiguration> = s.object<SentimentConfiguration>(
  {
    behavior: behaviorSentimentConfigurationSchema,
    _keysMap: {
      behavior: "Behavior",
    },
  },
  { additionalProperties: s.json() },
);
