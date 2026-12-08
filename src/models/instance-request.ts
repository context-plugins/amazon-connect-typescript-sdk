import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  identityManagementTypeInstanceRequestSchema,
  type IdentityManagementTypeInstanceRequest,
} from "./identity-management-type-instance-request.js";

export type InstanceRequest = {
  /** The idempotency token. */
  clientToken?: string;
  /** The type of identity management for your Connect Customer users. */
  identityManagementType: IdentityManagementTypeInstanceRequest;
  /** The name for your instance. */
  instanceAlias?: string;
  /** The identifier for the directory. */
  directoryId?: string;
  /** Your contact center handles incoming contacts. */
  inboundCallsEnabled: boolean;
  /** Your contact center allows outbound calls. */
  outboundCallsEnabled: boolean;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceRequestSchema: Schema<InstanceRequest> = s.object<InstanceRequest>(
  {
    clientToken: s.optional(s.string()),
    identityManagementType: identityManagementTypeInstanceRequestSchema,
    instanceAlias: s.optional(s.string()),
    directoryId: s.optional(s.string()),
    inboundCallsEnabled: s.boolean(),
    outboundCallsEnabled: s.boolean(),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      clientToken: "ClientToken",
      identityManagementType: "IdentityManagementType",
      instanceAlias: "InstanceAlias",
      directoryId: "DirectoryId",
      inboundCallsEnabled: "InboundCallsEnabled",
      outboundCallsEnabled: "OutboundCallsEnabled",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
