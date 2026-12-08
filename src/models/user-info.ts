import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserInfo = {
  /** The user identifier for the contact. */
  userId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userInfoSchema: Schema<UserInfo> = s.object<UserInfo>(
  {
    userId: s.optional(s.string()),
    _keysMap: {
      userId: "UserId",
    },
  },
  { additionalProperties: s.json() },
);
