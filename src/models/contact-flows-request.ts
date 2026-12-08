import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusContactFlowsRequestSchema,
  type StatusContactFlowsRequest,
} from "./status-contact-flows-request.js";
import {
  typeAmazonConnectServiceContactFlowsApiSchema,
  type TypeAmazonConnectServiceContactFlowsApi,
} from "./type-amazon-connect-service-contact-flows-api.js";

export type ContactFlowsRequest = {
  /** The name of the flow. */
  name: string;
  /**
   * The type of the flow. For descriptions of the available types, see Choose a flow type in the
   * Connect Customer Administrator Guide.
   */
  type: TypeAmazonConnectServiceContactFlowsApi;
  /** The description of the flow. */
  description?: string;
  /**
   * The JSON string that represents the content of the flow. For an example, see Example flow in
   * Connect Customer Flow language. Length Constraints: Minimum length of 1. Maximum length of
   * 256000.
   */
  content: string;
  /**
   * Indicates the flow status as either SAVED or PUBLISHED. The PUBLISHED status will initiate
   * validation on the content. the SAVED status does not initiate validation of the content. SAVED
   * | PUBLISHED.
   */
  status?: StatusContactFlowsRequest;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowsRequestSchema: Schema<ContactFlowsRequest> = s.object<ContactFlowsRequest>(
  {
    name: s.string(),
    type: typeAmazonConnectServiceContactFlowsApiSchema,
    description: s.optional(s.string()),
    content: s.string(),
    status: s.optional(s.lazy(() => statusContactFlowsRequestSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      type: "Type",
      description: "Description",
      content: "Content",
      status: "Status",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
