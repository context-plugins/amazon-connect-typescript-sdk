import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routingProfileSchema, type RoutingProfile } from "./routing-profile.js";

export type DescribeRoutingProfileResponse = {
  routingProfile?: RoutingProfile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRoutingProfileResponseSchema: Schema<DescribeRoutingProfileResponse> =
  s.object<DescribeRoutingProfileResponse>(
    {
      routingProfile: s.optional(s.lazy(() => routingProfileSchema)),
      _keysMap: {
        routingProfile: "RoutingProfile",
      },
    },
    { additionalProperties: s.json() },
  );
