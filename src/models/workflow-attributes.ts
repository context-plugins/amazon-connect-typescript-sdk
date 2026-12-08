import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  appflowIntegrationWorkflowAttributesSchema,
  type AppflowIntegrationWorkflowAttributes,
} from "./appflow-integration-workflow-attributes.js";

export type WorkflowAttributes = {
  appflowIntegration?: AppflowIntegrationWorkflowAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowAttributesSchema: Schema<WorkflowAttributes> = s.object<WorkflowAttributes>(
  {
    appflowIntegration: s.optional(s.lazy(() => appflowIntegrationWorkflowAttributesSchema)),
    _keysMap: {
      appflowIntegration: "AppflowIntegration",
    },
  },
  { additionalProperties: s.json() },
);
