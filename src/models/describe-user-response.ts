import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userSchema, type User } from "./user.js";

export type DescribeUserResponse = {
  user?: User;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeUserResponseSchema: Schema<DescribeUserResponse> = s.object<DescribeUserResponse>(
  {
    user: s.optional(s.lazy(() => userSchema)),
    _keysMap: {
      user: "User",
    },
  },
  { additionalProperties: s.json() },
);
