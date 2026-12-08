import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AnalyticsModeContactStartConversationalAnalyticsJobRequest = {
  PostContact: "PostContact",
  RealTime: "RealTime",
  ContactLens: "ContactLens",
  AutomatedInteraction: "AutomatedInteraction",
} as const;
export type AnalyticsModeContactStartConversationalAnalyticsJobRequest =
  | (typeof AnalyticsModeContactStartConversationalAnalyticsJobRequest)[keyof typeof AnalyticsModeContactStartConversationalAnalyticsJobRequest]
  | (string & {});

export const analyticsModeContactStartConversationalAnalyticsJobRequestSchema: EnumSchema<AnalyticsModeContactStartConversationalAnalyticsJobRequest> =
  s.enumOf<AnalyticsModeContactStartConversationalAnalyticsJobRequest>(
    AnalyticsModeContactStartConversationalAnalyticsJobRequest,
  );
