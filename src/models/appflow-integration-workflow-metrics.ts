import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AppflowIntegrationWorkflowMetrics = {
  /** Number of records processed in APPFLOW_INTEGRATION workflow. */
  recordsProcessed: number;
  /** Total steps completed in APPFLOW_INTEGRATION workflow. */
  stepsCompleted: number;
  /** Total steps in APPFLOW_INTEGRATION workflow. */
  totalSteps: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appflowIntegrationWorkflowMetricsSchema: Schema<AppflowIntegrationWorkflowMetrics> =
  s.object<AppflowIntegrationWorkflowMetrics>(
    {
      recordsProcessed: s.int(),
      stepsCompleted: s.int(),
      totalSteps: s.int(),
      _keysMap: {
        recordsProcessed: "RecordsProcessed",
        stepsCompleted: "StepsCompleted",
        totalSteps: "TotalSteps",
      },
    },
    { additionalProperties: s.json() },
  );
