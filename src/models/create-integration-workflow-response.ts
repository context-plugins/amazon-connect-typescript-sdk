import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateIntegrationWorkflowResponse = {
  /** Unique identifier for the workflow. */
  workflowId: string;
  /** A message indicating create request was received. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIntegrationWorkflowResponseSchema: Schema<CreateIntegrationWorkflowResponse> =
  s.object<CreateIntegrationWorkflowResponse>(
    {
      workflowId: s.string(),
      message: s.string(),
      _keysMap: {
        workflowId: "WorkflowId",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
