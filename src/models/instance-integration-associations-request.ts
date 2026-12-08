import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  integrationTypeInstanceIntegrationAssociationsRequestSchema,
  type IntegrationTypeInstanceIntegrationAssociationsRequest,
} from "./integration-type-instance-integration-associations-request.js";
import {
  sourceTypeInstanceIntegrationAssociationsRequestSchema,
  type SourceTypeInstanceIntegrationAssociationsRequest,
} from "./source-type-instance-integration-associations-request.js";

export type InstanceIntegrationAssociationsRequest = {
  /** The type of information to be ingested. */
  integrationType: IntegrationTypeInstanceIntegrationAssociationsRequest;
  /**
   * The Amazon Resource Name (ARN) of the integration. When integrating with Amazon Web Services
   * End User Messaging, the Connect Customer and Amazon Web Services End User Messaging instances
   * must be in the same account.
   */
  integrationArn: string;
  /**
   * The URL for the external application. This field is only required for the EVENT integration
   * type.
   */
  sourceApplicationUrl?: string;
  /**
   * The name of the external application. This field is only required for the EVENT integration
   * type.
   */
  sourceApplicationName?: string;
  /** The type of the data source. This field is only required for the EVENT integration type. */
  sourceType?: SourceTypeInstanceIntegrationAssociationsRequest;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceIntegrationAssociationsRequestSchema: Schema<InstanceIntegrationAssociationsRequest> =
  s.object<InstanceIntegrationAssociationsRequest>(
    {
      integrationType: integrationTypeInstanceIntegrationAssociationsRequestSchema,
      integrationArn: s.string(),
      sourceApplicationUrl: s.optional(s.string()),
      sourceApplicationName: s.optional(s.string()),
      sourceType: s.optional(s.lazy(() => sourceTypeInstanceIntegrationAssociationsRequestSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        integrationType: "IntegrationType",
        integrationArn: "IntegrationArn",
        sourceApplicationUrl: "SourceApplicationUrl",
        sourceApplicationName: "SourceApplicationName",
        sourceType: "SourceType",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
