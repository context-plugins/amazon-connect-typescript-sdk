import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userIdentityInfoSchema, type UserIdentityInfo } from "./user-identity-info.js";

export type UsersIdentityInfoRequest = {
  identityInfo: UserIdentityInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersIdentityInfoRequestSchema: Schema<UsersIdentityInfoRequest> =
  s.object<UsersIdentityInfoRequest>(
    {
      identityInfo: userIdentityInfoSchema,
      _keysMap: {
        identityInfo: "IdentityInfo",
      },
    },
    { additionalProperties: s.json() },
  );
