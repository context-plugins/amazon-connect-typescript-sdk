import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of authentication that Connect Customer uses to call the external application endpoint.
 * You must specify an authentication type for A2A_SERVER applications. Valid values: API_KEY:
 * Connect Customer sends an API key that is stored in the Secrets Manager secret that you specify
 * in CredentialProviderIdentifier. CONNECT_JWT: Connect Customer issues a short-lived, signed JSON
 * Web Token (JWT). This authentication type doesn't require a stored credential.
 */
export const AuthType = {
  ApiKey: "API_KEY",
  ConnectJwt: "CONNECT_JWT",
} as const;
export type AuthType = (typeof AuthType)[keyof typeof AuthType] | (string & {});

export const authTypeSchema: EnumSchema<AuthType> = s.enumOf<AuthType>(AuthType);
