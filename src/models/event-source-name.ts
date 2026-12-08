import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the event source. */
export const EventSourceName = {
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
export type EventSourceName = (typeof EventSourceName)[keyof typeof EventSourceName] | (string & {});

export const eventSourceNameSchema: EnumSchema<EventSourceName> = s.enumOf<EventSourceName>(EventSourceName);
