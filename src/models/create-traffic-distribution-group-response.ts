import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateTrafficDistributionGroupResponse = {
  /**
   * The identifier of the traffic distribution group. This can be the ID or the ARN of the traffic
   * distribution group.
   */
  id?: string;
  /** The Amazon Resource Name (ARN) of the traffic distribution group. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTrafficDistributionGroupResponseSchema: Schema<CreateTrafficDistributionGroupResponse> =
  s.object<CreateTrafficDistributionGroupResponse>(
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
