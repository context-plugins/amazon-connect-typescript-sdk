import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeAmazonConnectServiceOperationsApiSchema,
  type ResourceTypeAmazonConnectServiceOperationsApi,
} from "./resource-type-amazon-connect-service-operations-api.js";

export type FlowAssociationsBatchRequest = {
  /**
   * A list of resource identifiers to retrieve flow associations. Amazon Web Services End User
   * Messaging SMS phone number ARN when using SMS_PHONE_NUMBER Amazon Web Services End User
   * Messaging Social phone number ARN when using WHATSAPP_MESSAGING_PHONE_NUMBER
   */
  resourceIds: string[];
  /** The type of resource association. */
  resourceType?: ResourceTypeAmazonConnectServiceOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowAssociationsBatchRequestSchema: Schema<FlowAssociationsBatchRequest> =
  s.object<FlowAssociationsBatchRequest>(
    {
      resourceIds: s.array(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeAmazonConnectServiceOperationsApiSchema)),
      _keysMap: {
        resourceIds: "ResourceIds",
        resourceType: "ResourceType",
      },
    },
    { additionalProperties: s.json() },
  );
