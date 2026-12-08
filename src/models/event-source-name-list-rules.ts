import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EventSourceNameListRules = {
  OnPostCallAnalysisAvailable: "OnPostCallAnalysisAvailable",
  OnRealTimeCallAnalysisAvailable: "OnRealTimeCallAnalysisAvailable",
  OnRealTimeChatAnalysisAvailable: "OnRealTimeChatAnalysisAvailable",
  OnPostChatAnalysisAvailable: "OnPostChatAnalysisAvailable",
  OnAfterCallWorkAvailable: "OnAfterCallWorkAvailable",
  OnAfterChatWorkAvailable: "OnAfterChatWorkAvailable",
  OnEmailAnalysisAvailable: "OnEmailAnalysisAvailable",
  OnZendeskTicketCreate: "OnZendeskTicketCreate",
  OnZendeskTicketStatusUpdate: "OnZendeskTicketStatusUpdate",
  OnSalesforceCaseCreate: "OnSalesforceCaseCreate",
  OnContactEvaluationSubmit: "OnContactEvaluationSubmit",
  OnMetricDataUpdate: "OnMetricDataUpdate",
  OnCaseCreate: "OnCaseCreate",
  OnCaseUpdate: "OnCaseUpdate",
  OnSlaBreach: "OnSlaBreach",
  OnAlertUpdate: "OnAlertUpdate",
  OnSchedulePublish: "OnSchedulePublish",
  OnScheduleUpdate: "OnScheduleUpdate",
  OnScheduleTimeOffRequestActivity: "OnScheduleTimeOffRequestActivity",
} as const;
export type EventSourceNameListRules =
  | (typeof EventSourceNameListRules)[keyof typeof EventSourceNameListRules]
  | (string & {});

export const eventSourceNameListRulesSchema: EnumSchema<EventSourceNameListRules> =
  s.enumOf<EventSourceNameListRules>(EventSourceNameListRules);
