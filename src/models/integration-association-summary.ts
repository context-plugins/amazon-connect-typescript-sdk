import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { integrationTypeSchema, type IntegrationType } from "./integration-type.js";
import {
  sourceTypeAmazonConnectServiceIntegrationAssociationsApiSchema,
  type SourceTypeAmazonConnectServiceIntegrationAssociationsApi,
} from "./source-type-amazon-connect-service-integration-associations-api.js";

export type IntegrationAssociationSummary = {
  /** The identifier for the AppIntegration association. */
  integrationAssociationId?: string;
  /** The Amazon Resource Name (ARN) for the AppIntegration association. */
  integrationAssociationArn?: string;
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId?: string;
  /** The integration type. */
  integrationType?: IntegrationType;
  /** The Amazon Resource Name (ARN) for the AppIntegration. */
  integrationArn?: string;
  /** The URL for the external application. */
  sourceApplicationUrl?: string;
  /** The user-provided, friendly name for the external application. */
  sourceApplicationName?: string;
  /** The name of the source. */
  sourceType?: SourceTypeAmazonConnectServiceIntegrationAssociationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const integrationAssociationSummarySchema: Schema<IntegrationAssociationSummary> =
  s.object<IntegrationAssociationSummary>(
    {
      integrationAssociationId: s.optional(s.string()),
      integrationAssociationArn: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      integrationType: s.optional(s.lazy(() => integrationTypeSchema)),
      integrationArn: s.optional(s.string()),
      sourceApplicationUrl: s.optional(s.string()),
      sourceApplicationName: s.optional(s.string()),
      sourceType: s.optional(s.lazy(() => sourceTypeAmazonConnectServiceIntegrationAssociationsApiSchema)),
      _keysMap: {
        integrationAssociationId: "IntegrationAssociationId",
        integrationAssociationArn: "IntegrationAssociationArn",
        instanceId: "InstanceId",
        integrationType: "IntegrationType",
        integrationArn: "IntegrationArn",
        sourceApplicationUrl: "SourceApplicationUrl",
        sourceApplicationName: "SourceApplicationName",
        sourceType: "SourceType",
      },
    },
    { additionalProperties: s.json() },
  );
