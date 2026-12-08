import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateContactFlowSchema, type StateContactFlow } from "./state-contact-flow.js";
import { statusContactFlowSchema, type StatusContactFlow } from "./status-contact-flow.js";
import { typeContactFlowSchema, type TypeContactFlow } from "./type-contact-flow.js";

export type ContactFlowAmazonConnectServiceOperationsApi = {
  /** The Amazon Resource Name (ARN) of the flow. */
  arn?: string;
  /** The identifier of the flow. */
  id?: string;
  /** The name of the flow. */
  name?: string;
  /**
   * The type of the flow. For descriptions of the available types, see Choose a flow type in the
   * Connect Customer Administrator Guide.
   */
  type?: TypeContactFlow;
  /** The type of flow. */
  state?: StateContactFlow;
  /** The status of the flow. */
  status?: StatusContactFlow;
  /** The description of the flow. */
  description?: string;
  /**
   * The JSON string that represents the content of the flow. For an example, see Example flow in
   * Connect Customer Flow language. Length Constraints: Minimum length of 1. Maximum length of
   * 256000.
   */
  content?: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Indicates the checksum value of the flow content. */
  flowContentSha256?: string;
  /** The identifier of the flow version. */
  version?: number;
  /** The description of the flow version. */
  versionDescription?: string;
  /** The time at which the flow was last modified. */
  lastModifiedTime?: Date;
  /** The region in which the flow was last modified */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowAmazonConnectServiceOperationsApiSchema: Schema<ContactFlowAmazonConnectServiceOperationsApi> =
  s.object<ContactFlowAmazonConnectServiceOperationsApi>(
    {
      arn: s.optional(s.string()),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeContactFlowSchema)),
      state: s.optional(s.lazy(() => stateContactFlowSchema)),
      status: s.optional(s.lazy(() => statusContactFlowSchema)),
      description: s.optional(s.string()),
      content: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      flowContentSha256: s.optional(s.string()),
      version: s.optional(s.int()),
      versionDescription: s.optional(s.string()),
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        id: "Id",
        name: "Name",
        type: "Type",
        state: "State",
        status: "Status",
        description: "Description",
        content: "Content",
        tags: "Tags",
        flowContentSha256: "FlowContentSha256",
        version: "Version",
        versionDescription: "VersionDescription",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedRegion: "LastModifiedRegion",
      },
    },
    { additionalProperties: s.json() },
  );
