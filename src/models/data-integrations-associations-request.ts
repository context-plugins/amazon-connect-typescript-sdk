import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionConfigurationSchema, type ExecutionConfiguration } from "./execution-configuration.js";

export type DataIntegrationsAssociationsRequest = {
  /** The identifier for the client that is associated with the DataIntegration association. */
  clientId?: string;
  objectConfiguration?: Record<string, unknown>;
  /** The URI of the data destination. */
  destinationUri?: string;
  /** The mapping of metadata to be extracted from the data. */
  clientAssociationMetadata?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  executionConfiguration?: ExecutionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataIntegrationsAssociationsRequestSchema: Schema<DataIntegrationsAssociationsRequest> =
  s.object<DataIntegrationsAssociationsRequest>(
    {
      clientId: s.optional(s.string()),
      objectConfiguration: s.optional(s.record(s.string(), s.unknown())),
      destinationUri: s.optional(s.string()),
      clientAssociationMetadata: s.optional(s.record(s.string(), s.string())),
      clientToken: s.optional(s.string()),
      executionConfiguration: s.optional(s.lazy(() => executionConfigurationSchema)),
      _keysMap: {
        clientId: "ClientId",
        objectConfiguration: "ObjectConfiguration",
        destinationUri: "DestinationURI",
        clientAssociationMetadata: "ClientAssociationMetadata",
        clientToken: "ClientToken",
        executionConfiguration: "ExecutionConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
