import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTypeSchema, type ResourceType } from "./resource-type.js";

export type FlowAssociationsRequest = {
  /**
   * The identifier of the resource. Amazon Web Services End User Messaging SMS phone number ARN
   * when using SMS_PHONE_NUMBER Amazon Web Services End User Messaging Social phone number ARN when
   * using WHATSAPP_MESSAGING_PHONE_NUMBER
   */
  resourceId: string;
  /** The identifier of the flow. */
  flowId: string;
  /** A valid resource type. */
  resourceType: ResourceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowAssociationsRequestSchema: Schema<FlowAssociationsRequest> =
  s.object<FlowAssociationsRequest>(
    {
      resourceId: s.string(),
      flowId: s.string(),
      resourceType: resourceTypeSchema,
      _keysMap: {
        resourceId: "ResourceId",
        flowId: "FlowId",
        resourceType: "ResourceType",
      },
    },
    { additionalProperties: s.json() },
  );
