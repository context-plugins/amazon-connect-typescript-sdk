import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeAmazonConnectServiceOperationsApiSchema,
  type ResourceTypeAmazonConnectServiceOperationsApi,
} from "./resource-type-amazon-connect-service-operations-api.js";

export type FlowAssociationSummary = {
  /** The identifier of the resource. */
  resourceId?: string;
  /** The identifier of the flow. */
  flowId?: string;
  /** The type of resource association. */
  resourceType?: ResourceTypeAmazonConnectServiceOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowAssociationSummarySchema: Schema<FlowAssociationSummary> = s.object<FlowAssociationSummary>(
  {
    resourceId: s.optional(s.string()),
    flowId: s.optional(s.string()),
    resourceType: s.optional(s.lazy(() => resourceTypeAmazonConnectServiceOperationsApiSchema)),
    _keysMap: {
      resourceId: "ResourceId",
      flowId: "FlowId",
      resourceType: "ResourceType",
    },
  },
  { additionalProperties: s.json() },
);
