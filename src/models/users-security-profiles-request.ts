import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UsersSecurityProfilesRequest = {
  /** The identifiers of the security profiles for the user. */
  securityProfileIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersSecurityProfilesRequestSchema: Schema<UsersSecurityProfilesRequest> =
  s.object<UsersSecurityProfilesRequest>(
    {
      securityProfileIds: s.array(s.string()),
      _keysMap: {
        securityProfileIds: "SecurityProfileIds",
      },
    },
    { additionalProperties: s.json() },
  );
