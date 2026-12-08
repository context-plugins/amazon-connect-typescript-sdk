import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeEndpointSchema, type TypeEndpoint } from "./type-endpoint.js";

export type Endpoint = {
  /** Type of the endpoint. */
  type?: TypeEndpoint;
  /** Address of the endpoint. */
  address?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointSchema: Schema<Endpoint> = s.object<Endpoint>(
  {
    type: s.optional(s.lazy(() => typeEndpointSchema)),
    address: s.optional(s.string()),
    _keysMap: {
      type: "Type",
      address: "Address",
    },
  },
  { additionalProperties: s.json() },
);
