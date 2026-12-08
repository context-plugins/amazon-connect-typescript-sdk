import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action type. */
export const ActionType = {
  CreateTask: "CREATE_TASK",
  AssignContactCategory: "ASSIGN_CONTACT_CATEGORY",
  GenerateEventbridgeEvent: "GENERATE_EVENTBRIDGE_EVENT",
  SendNotification: "SEND_NOTIFICATION",
  CreateCase: "CREATE_CASE",
  UpdateCase: "UPDATE_CASE",
  AssignSla: "ASSIGN_SLA",
  EndAssociatedTasks: "END_ASSOCIATED_TASKS",
  EndAssociatedEmails: "END_ASSOCIATED_EMAILS",
  SubmitAutoEvaluation: "SUBMIT_AUTO_EVALUATION",
  ExtractInformation: "EXTRACT_INFORMATION",
  SendInAppNotification: "SEND_IN_APP_NOTIFICATION",
} as const;
export type ActionType = (typeof ActionType)[keyof typeof ActionType] | (string & {});

export const actionTypeSchema: EnumSchema<ActionType> = s.enumOf<ActionType>(ActionType);
