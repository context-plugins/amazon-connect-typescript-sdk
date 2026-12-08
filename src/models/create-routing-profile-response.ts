import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRoutingProfileResponse = {
  /** The Amazon Resource Name (ARN) of the routing profile. */
  routingProfileArn?: string;
  /** The identifier of the routing profile. */
  routingProfileId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRoutingProfileResponseSchema: Schema<CreateRoutingProfileResponse> =
  s.object<CreateRoutingProfileResponse>(
    {
      routingProfileArn: s.optional(s.string()),
      routingProfileId: s.optional(s.string()),
      _keysMap: {
        routingProfileArn: "RoutingProfileArn",
        routingProfileId: "RoutingProfileId",
      },
    },
    { additionalProperties: s.json() },
  );
