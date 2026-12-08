import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userPhoneConfigSchema, type UserPhoneConfig } from "./user-phone-config.js";

export type UsersPhoneConfigRequest = {
  phoneConfig: UserPhoneConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersPhoneConfigRequestSchema: Schema<UsersPhoneConfigRequest> =
  s.object<UsersPhoneConfigRequest>(
    {
      phoneConfig: userPhoneConfigSchema,
      _keysMap: {
        phoneConfig: "PhoneConfig",
      },
    },
    { additionalProperties: s.json() },
  );
