import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeAmazonConnectServiceParticipantApiSchema,
  type ResourceTypeAmazonConnectServiceParticipantApi,
} from "./resource-type-amazon-connect-service-participant-api.js";

export type ParticipantConnectResourceNotFoundExceptionError = {
  message?: string;
  /** The identifier of the resource. */
  resourceId?: string;
  /** The type of Connect Customer resource. */
  resourceType?: ResourceTypeAmazonConnectServiceParticipantApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantConnectResourceNotFoundExceptionErrorSchema: Schema<ParticipantConnectResourceNotFoundExceptionError> =
  s.object<ParticipantConnectResourceNotFoundExceptionError>(
    {
      message: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeAmazonConnectServiceParticipantApiSchema)),
      _keysMap: {
        message: "Message",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
      },
    },
    { additionalProperties: s.json() },
  );
