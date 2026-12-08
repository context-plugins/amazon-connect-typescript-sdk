import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceConnectorTypeSchema, type SourceConnectorType } from "./source-connector-type.js";

export type AppflowIntegrationWorkflowAttributes = {
  /**
   * Specifies the source connector type, such as Salesforce, ServiceNow, and Marketo. Indicates
   * source of ingestion.
   */
  sourceConnectorType: SourceConnectorType;
  /** The name of the AppFlow connector profile used for ingestion. */
  connectorProfileName: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role. Customer Profiles assumes this role to create
   * resources on your behalf as part of workflow execution.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appflowIntegrationWorkflowAttributesSchema: Schema<AppflowIntegrationWorkflowAttributes> =
  s.object<AppflowIntegrationWorkflowAttributes>(
    {
      sourceConnectorType: sourceConnectorTypeSchema,
      connectorProfileName: s.string(),
      roleArn: s.optional(s.string()),
      _keysMap: {
        sourceConnectorType: "SourceConnectorType",
        connectorProfileName: "ConnectorProfileName",
        roleArn: "RoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
