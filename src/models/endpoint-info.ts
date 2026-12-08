import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonConnectServiceContactsApiSchema,
  type TypeAmazonConnectServiceContactsApi,
} from "./type-amazon-connect-service-contacts-api.js";

export type EndpointInfo = {
  /** Type of endpoint. */
  type?: TypeAmazonConnectServiceContactsApi;
  /** Address of the endpoint. */
  address?: string;
  /** Display name of the endpoint. */
  displayName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointInfoSchema: Schema<EndpointInfo> = s.object<EndpointInfo>(
  {
    type: s.optional(s.lazy(() => typeAmazonConnectServiceContactsApiSchema)),
    address: s.optional(s.string()),
    displayName: s.optional(s.string()),
    _keysMap: {
      type: "Type",
      address: "Address",
      displayName: "DisplayName",
    },
  },
  { additionalProperties: s.json() },
);
