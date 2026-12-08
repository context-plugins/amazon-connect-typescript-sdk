import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeAmazonConnectServiceMetricsApiSchema,
  type ResourceTypeAmazonConnectServiceMetricsApi,
} from "./resource-type-amazon-connect-service-metrics-api.js";

export type ResourceInUseExceptionError = {
  message?: string;
  /** The type of resource. */
  resourceType?: ResourceTypeAmazonConnectServiceMetricsApi;
  /** The identifier for the resource. */
  resourceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceInUseExceptionErrorSchema: Schema<ResourceInUseExceptionError> =
  s.object<ResourceInUseExceptionError>(
    {
      message: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeAmazonConnectServiceMetricsApiSchema)),
      resourceId: s.optional(s.string()),
      _keysMap: {
        message: "Message",
        resourceType: "ResourceType",
        resourceId: "ResourceId",
      },
    },
    { additionalProperties: s.json() },
  );
