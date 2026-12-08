import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrafficDistributionGroupUserRequest = {
  /** The identifier of the user account. This can be the ID or the ARN of the user. */
  userId: string;
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trafficDistributionGroupUserRequestSchema: Schema<TrafficDistributionGroupUserRequest> =
  s.object<TrafficDistributionGroupUserRequest>(
    {
      userId: s.string(),
      instanceId: s.string(),
      _keysMap: {
        userId: "UserId",
        instanceId: "InstanceId",
      },
    },
    { additionalProperties: s.json() },
  );
