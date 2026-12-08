import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  appflowIntegrationWorkflowStepSchema,
  type AppflowIntegrationWorkflowStep,
} from "./appflow-integration-workflow-step.js";

export type WorkflowStepItem = {
  appflowIntegration?: AppflowIntegrationWorkflowStep;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowStepItemSchema: Schema<WorkflowStepItem> = s.object<WorkflowStepItem>(
  {
    appflowIntegration: s.optional(s.lazy(() => appflowIntegrationWorkflowStepSchema)),
    _keysMap: {
      appflowIntegration: "AppflowIntegration",
    },
  },
  { additionalProperties: s.json() },
);
