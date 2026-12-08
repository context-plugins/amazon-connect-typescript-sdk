import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrafficDistributionGroupRequest = {
  /** The name for the traffic distribution group. */
  name: string;
  /** A description for the traffic distribution group. */
  description?: string;
  /**
   * The identifier of the Connect Customer instance that has been replicated. You can find the
   * instanceId in the ARN of the instance.
   */
  instanceId: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trafficDistributionGroupRequestSchema: Schema<TrafficDistributionGroupRequest> =
  s.object<TrafficDistributionGroupRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      instanceId: s.string(),
      clientToken: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        name: "Name",
        description: "Description",
        instanceId: "InstanceId",
        clientToken: "ClientToken",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
