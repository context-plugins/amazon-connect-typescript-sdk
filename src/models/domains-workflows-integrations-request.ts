import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  profileIntegrationConfigSchema,
  type ProfileIntegrationConfig,
} from "./profile-integration-config.js";

export type DomainsWorkflowsIntegrationsRequest = {
  /**
   * The type of workflow. The only supported value is APPFLOW_INTEGRATION.
   *
   * @default "APPFLOW_INTEGRATION"
   */
  workflowType?: "APPFLOW_INTEGRATION";
  integrationConfig: ProfileIntegrationConfig;
  /** The name of the profile object type. */
  objectTypeName: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role. Customer Profiles assumes this role to create
   * resources on your behalf as part of workflow execution.
   */
  roleArn: string;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsWorkflowsIntegrationsRequestSchema: Schema<DomainsWorkflowsIntegrationsRequest> =
  s.object<DomainsWorkflowsIntegrationsRequest>(
    {
      workflowType: s.defaulted(s.literal("APPFLOW_INTEGRATION"), "APPFLOW_INTEGRATION"),
      integrationConfig: profileIntegrationConfigSchema,
      objectTypeName: s.string(),
      roleArn: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        workflowType: "WorkflowType",
        integrationConfig: "IntegrationConfig",
        objectTypeName: "ObjectTypeName",
        roleArn: "RoleArn",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
