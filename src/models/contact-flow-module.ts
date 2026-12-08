import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  externalInvocationConfigurationSchema,
  type ExternalInvocationConfiguration,
} from "./external-invocation-configuration.js";
import {
  stateAmazonConnectServiceContactFlowModulesApiSchema,
  type StateAmazonConnectServiceContactFlowModulesApi,
} from "./state-amazon-connect-service-contact-flow-modules-api.js";
import {
  statusAmazonConnectServiceContactFlowModulesApiSchema,
  type StatusAmazonConnectServiceContactFlowModulesApi,
} from "./status-amazon-connect-service-contact-flow-modules-api.js";

export type ContactFlowModule = {
  /** The Amazon Resource Name (ARN). */
  arn?: string;
  /** The identifier of the flow module. */
  id?: string;
  /** The name of the flow module. */
  name?: string;
  /**
   * The JSON string that represents the content of the flow. For an example, see Example flow in
   * Connect Customer Flow language.
   */
  content?: string;
  /** The description of the flow module. */
  description?: string;
  /** The type of flow module. */
  state?: StateAmazonConnectServiceContactFlowModulesApi;
  /** The status of the flow module. */
  status?: StatusAmazonConnectServiceContactFlowModulesApi;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Hash of the module content for integrity verification. */
  flowModuleContentSha256?: string;
  /** The version of the flow module. */
  version?: number;
  /** Description of the version. */
  versionDescription?: string;
  /** The configuration settings for the flow module. */
  settings?: string;
  externalInvocationConfiguration?: ExternalInvocationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowModuleSchema: Schema<ContactFlowModule> = s.object<ContactFlowModule>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    content: s.optional(s.string()),
    description: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonConnectServiceContactFlowModulesApiSchema)),
    status: s.optional(s.lazy(() => statusAmazonConnectServiceContactFlowModulesApiSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    flowModuleContentSha256: s.optional(s.string()),
    version: s.optional(s.int()),
    versionDescription: s.optional(s.string()),
    settings: s.optional(s.string()),
    externalInvocationConfiguration: s.optional(s.lazy(() => externalInvocationConfigurationSchema)),
    _keysMap: {
      arn: "Arn",
      id: "Id",
      name: "Name",
      content: "Content",
      description: "Description",
      state: "State",
      status: "Status",
      tags: "Tags",
      flowModuleContentSha256: "FlowModuleContentSha256",
      version: "Version",
      versionDescription: "VersionDescription",
      settings: "Settings",
      externalInvocationConfiguration: "ExternalInvocationConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
