import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls whether sentiment analysis is applied to the analytics output. Valid values: Enable |
 * Disable.
 */
export const BehaviorSentimentConfiguration = {
  Enable: "Enable",
  Disable: "Disable",
} as const;
export type BehaviorSentimentConfiguration =
  | (typeof BehaviorSentimentConfiguration)[keyof typeof BehaviorSentimentConfiguration]
  | (string & {});

export const behaviorSentimentConfigurationSchema: EnumSchema<BehaviorSentimentConfiguration> =
  s.enumOf<BehaviorSentimentConfiguration>(BehaviorSentimentConfiguration);
