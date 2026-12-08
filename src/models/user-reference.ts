import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserReference = {
  /** The unique identifier for the user. */
  id?: string;
  /** The Amazon Resource Name (ARN) for the user. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userReferenceSchema: Schema<UserReference> = s.object<UserReference>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
