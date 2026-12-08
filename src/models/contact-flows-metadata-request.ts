import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactFlowStateAmazonConnectServiceMetadataApiSchema,
  type ContactFlowStateAmazonConnectServiceMetadataApi,
} from "./contact-flow-state-amazon-connect-service-metadata-api.js";

export type ContactFlowsMetadataRequest = {
  /** The name of the flow. */
  name?: string;
  /** The description of the flow. */
  description?: string;
  /** The state of flow. */
  contactFlowState?: ContactFlowStateAmazonConnectServiceMetadataApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowsMetadataRequestSchema: Schema<ContactFlowsMetadataRequest> =
  s.object<ContactFlowsMetadataRequest>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      contactFlowState: s.optional(s.lazy(() => contactFlowStateAmazonConnectServiceMetadataApiSchema)),
      _keysMap: {
        name: "Name",
        description: "Description",
        contactFlowState: "ContactFlowState",
      },
    },
    { additionalProperties: s.json() },
  );
