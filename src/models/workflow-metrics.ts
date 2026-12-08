import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  appflowIntegrationWorkflowMetricsSchema,
  type AppflowIntegrationWorkflowMetrics,
} from "./appflow-integration-workflow-metrics.js";

export type WorkflowMetrics = {
  appflowIntegration?: AppflowIntegrationWorkflowMetrics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowMetricsSchema: Schema<WorkflowMetrics> = s.object<WorkflowMetrics>(
  {
    appflowIntegration: s.optional(s.lazy(() => appflowIntegrationWorkflowMetricsSchema)),
    _keysMap: {
      appflowIntegration: "AppflowIntegration",
    },
  },
  { additionalProperties: s.json() },
);
