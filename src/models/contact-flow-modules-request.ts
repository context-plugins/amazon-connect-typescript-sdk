import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  externalInvocationConfigurationSchema,
  type ExternalInvocationConfiguration,
} from "./external-invocation-configuration.js";

export type ContactFlowModulesRequest = {
  /** The name of the flow module. */
  name: string;
  /** The description of the flow module. */
  description?: string;
  /**
   * The JSON string that represents the content of the flow. For an example, see Example flow in
   * Connect Customer Flow language.
   */
  content: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** The configuration settings for the flow module. */
  settings?: string;
  externalInvocationConfiguration?: ExternalInvocationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowModulesRequestSchema: Schema<ContactFlowModulesRequest> =
  s.object<ContactFlowModulesRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      content: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      clientToken: s.optional(s.string()),
      settings: s.optional(s.string()),
      externalInvocationConfiguration: s.optional(s.lazy(() => externalInvocationConfigurationSchema)),
      _keysMap: {
        name: "Name",
        description: "Description",
        content: "Content",
        tags: "Tags",
        clientToken: "ClientToken",
        settings: "Settings",
        externalInvocationConfiguration: "ExternalInvocationConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
