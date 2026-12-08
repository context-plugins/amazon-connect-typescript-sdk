import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workflowStepItemSchema, type WorkflowStepItem } from "./workflow-step-item.js";
import { workflowTypeSchema, type WorkflowType } from "./workflow-type.js";

export type GetWorkflowStepsResponse = {
  /** Unique identifier for the workflow. */
  workflowId?: string;
  /** The type of workflow. The only supported value is APPFLOW_INTEGRATION. */
  workflowType?: WorkflowType;
  /** List containing workflow step details. */
  items?: WorkflowStepItem[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWorkflowStepsResponseSchema: Schema<GetWorkflowStepsResponse> =
  s.object<GetWorkflowStepsResponse>(
    {
      workflowId: s.optional(s.string()),
      workflowType: s.optional(s.lazy(() => workflowTypeSchema)),
      items: s.optional(s.array(s.lazy(() => workflowStepItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        workflowId: "WorkflowId",
        workflowType: "WorkflowType",
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
