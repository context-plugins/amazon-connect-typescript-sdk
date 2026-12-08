import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAuthenticationUrlResponse = {
  /**
   * The URL where the customer will sign in to the identity provider. This URL contains the
   * authorize endpoint for the Cognito UserPool used in the authentication.
   */
  authenticationUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAuthenticationUrlResponseSchema: Schema<GetAuthenticationUrlResponse> =
  s.object<GetAuthenticationUrlResponse>(
    {
      authenticationUrl: s.optional(s.string()),
      _keysMap: {
        authenticationUrl: "AuthenticationUrl",
      },
    },
    { additionalProperties: s.json() },
  );
