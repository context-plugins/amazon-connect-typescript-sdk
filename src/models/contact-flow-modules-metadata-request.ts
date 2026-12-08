import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonConnectServiceMetadataApiSchema,
  type StateAmazonConnectServiceMetadataApi,
} from "./state-amazon-connect-service-metadata-api.js";

export type ContactFlowModulesMetadataRequest = {
  /** The name of the flow module. */
  name?: string;
  /** The description of the flow module. */
  description?: string;
  /** The state of flow module. */
  state?: StateAmazonConnectServiceMetadataApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowModulesMetadataRequestSchema: Schema<ContactFlowModulesMetadataRequest> =
  s.object<ContactFlowModulesMetadataRequest>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAmazonConnectServiceMetadataApiSchema)),
      _keysMap: {
        name: "Name",
        description: "Description",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
