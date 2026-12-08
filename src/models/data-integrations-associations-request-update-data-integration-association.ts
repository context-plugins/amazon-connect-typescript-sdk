import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionConfigurationSchema, type ExecutionConfiguration } from "./execution-configuration.js";

export type DataIntegrationsAssociationsRequestUpdateDataIntegrationAssociation = {
  executionConfiguration: ExecutionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataIntegrationsAssociationsRequestUpdateDataIntegrationAssociationSchema: Schema<DataIntegrationsAssociationsRequestUpdateDataIntegrationAssociation> =
  s.object<DataIntegrationsAssociationsRequestUpdateDataIntegrationAssociation>(
    {
      executionConfiguration: executionConfigurationSchema,
      _keysMap: {
        executionConfiguration: "ExecutionConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
