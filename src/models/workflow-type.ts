import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of workflow. The only supported value is APPFLOW_INTEGRATION. */
export const WorkflowType = {
  AppflowIntegration: "APPFLOW_INTEGRATION",
} as const;
export type WorkflowType = (typeof WorkflowType)[keyof typeof WorkflowType] | (string & {});

export const workflowTypeSchema: EnumSchema<WorkflowType> = s.enumOf<WorkflowType>(WorkflowType);
