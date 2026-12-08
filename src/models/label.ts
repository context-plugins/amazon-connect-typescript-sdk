import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The property label of the automation. */
export const Label = {
  OverallCustomerSentimentScore: "OVERALL_CUSTOMER_SENTIMENT_SCORE",
  OverallAgentSentimentScore: "OVERALL_AGENT_SENTIMENT_SCORE",
  CustomerSentimentScoreWithoutAgent: "CUSTOMER_SENTIMENT_SCORE_WITHOUT_AGENT",
  CustomerSentimentScoreWithAgent: "CUSTOMER_SENTIMENT_SCORE_WITH_AGENT",
  NonTalkTime: "NON_TALK_TIME",
  NonTalkTimePercentage: "NON_TALK_TIME_PERCENTAGE",
  NumberOfInterruptions: "NUMBER_OF_INTERRUPTIONS",
  ContactDuration: "CONTACT_DURATION",
  AgentInteractionDuration: "AGENT_INTERACTION_DURATION",
  CustomerHoldTime: "CUSTOMER_HOLD_TIME",
  LongestHoldDuration: "LONGEST_HOLD_DURATION",
  NumberOfHolds: "NUMBER_OF_HOLDS",
  AgentInteractionAndHoldDuration: "AGENT_INTERACTION_AND_HOLD_DURATION",
} as const;
export type Label = (typeof Label)[keyof typeof Label] | (string & {});

export const labelSchema: EnumSchema<Label> = s.enumOf<Label>(Label);
