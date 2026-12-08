import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplicationFinding = {
  /** The Amazon Resource Name (ARN) of the resource that the finding is for. */
  arn: string;
  /** The identifier of the resource that the finding is for. */
  id: string;
  /** The Amazon Web Services Region that the finding was detected in. */
  region?: string;
  /** The type of resource that the finding is for, such as QUEUE or ROUTING_PROFILE. */
  resourceType: string;
  /** The name of the resource that the finding is for. */
  name?: string;
  /**
   * The replication operation that produced the finding, such as a create, update, or delete of the
   * resource.
   */
  operation?: string;
  /**
   * A stable code that identifies the class of the finding. Use this code to look up the
   * recommended steps to resolve the finding.
   */
  referenceCode?: string;
  /** A human-readable description of the finding and the action, if any, required to resolve it. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationFindingSchema: Schema<ReplicationFinding> = s.object<ReplicationFinding>(
  {
    arn: s.string(),
    id: s.string(),
    region: s.optional(s.string()),
    resourceType: s.string(),
    name: s.optional(s.string()),
    operation: s.optional(s.string()),
    referenceCode: s.optional(s.string()),
    message: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      id: "Id",
      region: "Region",
      resourceType: "ResourceType",
      name: "Name",
      operation: "Operation",
      referenceCode: "ReferenceCode",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
