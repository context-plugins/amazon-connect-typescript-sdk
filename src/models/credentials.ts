import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Credentials = {
  /** An access token generated for a federated user to access Connect Customer. */
  accessToken?: string;
  /**
   * A token generated with an expiration time for the session a user is logged in to Connect
   * Customer.
   */
  accessTokenExpiration?: Date;
  /** Renews a token generated for a user to access the Connect Customer instance. */
  refreshToken?: string;
  /** Renews the expiration timer for a generated token. */
  refreshTokenExpiration?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const credentialsSchema: Schema<Credentials> = s.object<Credentials>(
  {
    accessToken: s.optional(s.string()),
    accessTokenExpiration: s.optional(s.dateTime()),
    refreshToken: s.optional(s.string()),
    refreshTokenExpiration: s.optional(s.dateTime()),
    _keysMap: {
      accessToken: "AccessToken",
      accessTokenExpiration: "AccessTokenExpiration",
      refreshToken: "RefreshToken",
      refreshTokenExpiration: "RefreshTokenExpiration",
    },
  },
  { additionalProperties: s.json() },
);
