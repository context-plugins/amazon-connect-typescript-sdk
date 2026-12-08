import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UsersRoutingProfileRequest = {
  /** The identifier of the routing profile for the user. */
  routingProfileId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersRoutingProfileRequestSchema: Schema<UsersRoutingProfileRequest> =
  s.object<UsersRoutingProfileRequest>(
    {
      routingProfileId: s.string(),
      _keysMap: {
        routingProfileId: "RoutingProfileId",
      },
    },
    { additionalProperties: s.json() },
  );
