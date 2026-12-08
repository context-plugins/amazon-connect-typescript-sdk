import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTypeContactSchema, type ResourceTypeContact } from "./resource-type-contact.js";

export type ResourceInUseExceptionErrorAmazonConnectServiceOperationsApi = {
  message?: string;
  /** The type of resource. */
  resourceType?: ResourceTypeContact;
  /** The identifier for the resource. */
  resourceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceInUseExceptionErrorAmazonConnectServiceOperationsApiSchema: Schema<ResourceInUseExceptionErrorAmazonConnectServiceOperationsApi> =
  s.object<ResourceInUseExceptionErrorAmazonConnectServiceOperationsApi>(
    {
      message: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeContactSchema)),
      resourceId: s.optional(s.string()),
      _keysMap: {
        message: "Message",
        resourceType: "ResourceType",
        resourceId: "ResourceId",
      },
    },
    { additionalProperties: s.json() },
  );
