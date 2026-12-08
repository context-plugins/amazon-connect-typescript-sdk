import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authenticationProfileSchema, type AuthenticationProfile } from "./authentication-profile.js";

export type DescribeAuthenticationProfileResponse = {
  authenticationProfile?: AuthenticationProfile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAuthenticationProfileResponseSchema: Schema<DescribeAuthenticationProfileResponse> =
  s.object<DescribeAuthenticationProfileResponse>(
    {
      authenticationProfile: s.optional(s.lazy(() => authenticationProfileSchema)),
      _keysMap: {
        authenticationProfile: "AuthenticationProfile",
      },
    },
    { additionalProperties: s.json() },
  );
