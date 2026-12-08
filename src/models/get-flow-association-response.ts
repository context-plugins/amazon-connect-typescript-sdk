import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTypeSchema, type ResourceType } from "./resource-type.js";

export type GetFlowAssociationResponse = {
  /** The identifier of the resource. */
  resourceId?: string;
  /** The identifier of the flow. */
  flowId?: string;
  /** A valid resource type. */
  resourceType?: ResourceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFlowAssociationResponseSchema: Schema<GetFlowAssociationResponse> =
  s.object<GetFlowAssociationResponse>(
    {
      resourceId: s.optional(s.string()),
      flowId: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeSchema)),
      _keysMap: {
        resourceId: "ResourceId",
        flowId: "FlowId",
        resourceType: "ResourceType",
      },
    },
    { additionalProperties: s.json() },
  );
