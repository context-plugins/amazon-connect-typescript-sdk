import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplicateInstanceResponse = {
  /**
   * The identifier of the replicated instance. You can find the instanceId in the ARN of the
   * instance. The replicated instance has the same identifier as the instance it was replicated
   * from.
   */
  id?: string;
  /** The Amazon Resource Name (ARN) of the replicated instance. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicateInstanceResponseSchema: Schema<ReplicateInstanceResponse> =
  s.object<ReplicateInstanceResponse>(
    {
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      _keysMap: {
        id: "Id",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
