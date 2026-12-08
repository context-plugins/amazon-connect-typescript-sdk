import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionConfigurationSchema, type ExecutionConfiguration } from "./execution-configuration.js";
import { lastExecutionStatusSchema, type LastExecutionStatus } from "./last-execution-status.js";

export type DataIntegrationAssociationSummary = {
  /** The Amazon Resource Name (ARN) of the DataIntegration association. */
  dataIntegrationAssociationArn?: string;
  /** The Amazon Resource Name (ARN) of the DataIntegration. */
  dataIntegrationArn?: string;
  /** The identifier for the client that is associated with the DataIntegration association. */
  clientId?: string;
  /** The URI of the data destination. */
  destinationUri?: string;
  lastExecutionStatus?: LastExecutionStatus;
  executionConfiguration?: ExecutionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataIntegrationAssociationSummarySchema: Schema<DataIntegrationAssociationSummary> =
  s.object<DataIntegrationAssociationSummary>(
    {
      dataIntegrationAssociationArn: s.optional(s.string()),
      dataIntegrationArn: s.optional(s.string()),
      clientId: s.optional(s.string()),
      destinationUri: s.optional(s.string()),
      lastExecutionStatus: s.optional(s.lazy(() => lastExecutionStatusSchema)),
      executionConfiguration: s.optional(s.lazy(() => executionConfigurationSchema)),
      _keysMap: {
        dataIntegrationAssociationArn: "DataIntegrationAssociationArn",
        dataIntegrationArn: "DataIntegrationArn",
        clientId: "ClientId",
        destinationUri: "DestinationURI",
        lastExecutionStatus: "LastExecutionStatus",
        executionConfiguration: "ExecutionConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
