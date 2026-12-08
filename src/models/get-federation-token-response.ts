import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { credentialsSchema, type Credentials } from "./credentials.js";

export type GetFederationTokenResponse = {
  /** The identifier for the user. This can be the ID or the ARN of the user. */
  userId?: string;
  /** The Amazon Resource Name (ARN) of the user. */
  userArn?: string;
  credentials?: Credentials;
  /** The URL to sign into the user's instance. */
  signInUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFederationTokenResponseSchema: Schema<GetFederationTokenResponse> =
  s.object<GetFederationTokenResponse>(
    {
      userId: s.optional(s.string()),
      userArn: s.optional(s.string()),
      credentials: s.optional(s.lazy(() => credentialsSchema)),
      signInUrl: s.optional(s.string()),
      _keysMap: {
        userId: "UserId",
        userArn: "UserArn",
        credentials: "Credentials",
        signInUrl: "SignInUrl",
      },
    },
    { additionalProperties: s.json() },
  );
