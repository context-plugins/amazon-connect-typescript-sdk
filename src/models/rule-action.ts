import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTypeRuleActionSchema, type ActionTypeRuleAction } from "./action-type-rule-action.js";
import {
  assignSlaActionDefinitionSchema,
  type AssignSlaActionDefinition,
} from "./assign-sla-action-definition.js";
import {
  createCaseActionDefinitionSchema,
  type CreateCaseActionDefinition,
} from "./create-case-action-definition.js";
import {
  eventBridgeActionDefinitionSchema,
  type EventBridgeActionDefinition,
} from "./event-bridge-action-definition.js";
import {
  extractInformationActionDefinitionSchema,
  type ExtractInformationActionDefinition,
} from "./extract-information-action-definition.js";
import {
  sendInAppNotificationActionDefinitionSchema,
  type SendInAppNotificationActionDefinition,
} from "./send-in-app-notification-action-definition.js";
import {
  sendNotificationActionDefinitionSchema,
  type SendNotificationActionDefinition,
} from "./send-notification-action-definition.js";
import {
  submitAutoEvaluationActionDefinitionSchema,
  type SubmitAutoEvaluationActionDefinition,
} from "./submit-auto-evaluation-action-definition.js";
import { taskActionDefinitionSchema, type TaskActionDefinition } from "./task-action-definition.js";
import {
  updateCaseActionDefinitionSchema,
  type UpdateCaseActionDefinition,
} from "./update-case-action-definition.js";

export type RuleAction = {
  /** The type of action that creates a rule. */
  actionType: ActionTypeRuleAction;
  taskAction?: TaskActionDefinition;
  eventBridgeAction?: EventBridgeActionDefinition;
  assignContactCategoryAction?: Record<string, unknown>;
  sendNotificationAction?: SendNotificationActionDefinition;
  createCaseAction?: CreateCaseActionDefinition;
  updateCaseAction?: UpdateCaseActionDefinition;
  assignSlaAction?: AssignSlaActionDefinition;
  endAssociatedTasksAction?: Record<string, unknown>;
  endAssociatedEmailsAction?: Record<string, unknown>;
  submitAutoEvaluationAction?: SubmitAutoEvaluationActionDefinition;
  extractInformationAction?: ExtractInformationActionDefinition;
  sendInAppNotificationAction?: SendInAppNotificationActionDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleActionSchema: Schema<RuleAction> = s.object<RuleAction>(
  {
    actionType: actionTypeRuleActionSchema,
    taskAction: s.optional(s.lazy(() => taskActionDefinitionSchema)),
    eventBridgeAction: s.optional(s.lazy(() => eventBridgeActionDefinitionSchema)),
    assignContactCategoryAction: s.optional(s.record(s.string(), s.unknown())),
    sendNotificationAction: s.optional(s.lazy(() => sendNotificationActionDefinitionSchema)),
    createCaseAction: s.optional(s.lazy(() => createCaseActionDefinitionSchema)),
    updateCaseAction: s.optional(s.lazy(() => updateCaseActionDefinitionSchema)),
    assignSlaAction: s.optional(s.lazy(() => assignSlaActionDefinitionSchema)),
    endAssociatedTasksAction: s.optional(s.record(s.string(), s.unknown())),
    endAssociatedEmailsAction: s.optional(s.record(s.string(), s.unknown())),
    submitAutoEvaluationAction: s.optional(s.lazy(() => submitAutoEvaluationActionDefinitionSchema)),
    extractInformationAction: s.optional(s.lazy(() => extractInformationActionDefinitionSchema)),
    sendInAppNotificationAction: s.optional(s.lazy(() => sendInAppNotificationActionDefinitionSchema)),
    _keysMap: {
      actionType: "ActionType",
      taskAction: "TaskAction",
      eventBridgeAction: "EventBridgeAction",
      assignContactCategoryAction: "AssignContactCategoryAction",
      sendNotificationAction: "SendNotificationAction",
      createCaseAction: "CreateCaseAction",
      updateCaseAction: "UpdateCaseAction",
      assignSlaAction: "AssignSlaAction",
      endAssociatedTasksAction: "EndAssociatedTasksAction",
      endAssociatedEmailsAction: "EndAssociatedEmailsAction",
      submitAutoEvaluationAction: "SubmitAutoEvaluationAction",
      extractInformationAction: "ExtractInformationAction",
      sendInAppNotificationAction: "SendInAppNotificationAction",
    },
  },
  { additionalProperties: s.json() },
);
