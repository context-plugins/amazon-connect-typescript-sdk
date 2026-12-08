import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type UserUnion = {
  /** Represents the Connect Customer ARN of the user. */
  userArn?: string;
  /** Any provided entity. */
  customEntity?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userUnionSchema: Schema<UserUnion> = s.object<UserUnion>(
  {
    userArn: s.optional(s.string()),
    customEntity: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
