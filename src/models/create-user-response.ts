import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateUserResponse = {
  /** The identifier of the user account. */
  userId?: string;
  /** The Amazon Resource Name (ARN) of the user account. */
  userArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createUserResponseSchema: Schema<CreateUserResponse> = s.object<CreateUserResponse>(
  {
    userId: s.optional(s.string()),
    userArn: s.optional(s.string()),
    _keysMap: {
      userId: "UserId",
      userArn: "UserArn",
    },
  },
  { additionalProperties: s.json() },
);
