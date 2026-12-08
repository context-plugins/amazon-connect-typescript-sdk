import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authTypeSchema, type AuthType } from "./auth-type.js";

export type AuthConfig = {
  /**
   * The type of authentication that Connect Customer uses to call the external application
   * endpoint. You must specify an authentication type for A2A_SERVER applications. Valid values:
   * API_KEY: Connect Customer sends an API key that is stored in the Secrets Manager secret that
   * you specify in CredentialProviderIdentifier. CONNECT_JWT: Connect Customer issues a
   * short-lived, signed JSON Web Token (JWT). This authentication type doesn't require a stored
   * credential.
   */
  authType?: AuthType;
  /**
   * The ARN of the Secrets Manager secret that stores the credentials. The secret must be
   * accessible to Connect Customer. You must specify this ARN when AuthType is API_KEY. Don't
   * specify it when AuthType is CONNECT_JWT.
   */
  credentialProviderIdentifier?: string;
  /**
   * The value that Connect Customer uses as the audience (aud) claim of the JSON Web Token (JWT)
   * that it issues. You can specify this parameter only when AuthType is CONNECT_JWT. If you don't
   * specify it, the audience is the AccessUrl of the application. The value can't contain
   * connect.amazonaws.com.
   */
  audienceOverride?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authConfigSchema: Schema<AuthConfig> = s.object<AuthConfig>(
  {
    authType: s.optional(s.lazy(() => authTypeSchema)),
    credentialProviderIdentifier: s.optional(s.string()),
    audienceOverride: s.optional(s.string()),
    _keysMap: {
      authType: "AuthType",
      credentialProviderIdentifier: "CredentialProviderIdentifier",
      audienceOverride: "AudienceOverride",
    },
  },
  { additionalProperties: s.json() },
);
