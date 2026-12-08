import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateInstanceResponse = {
  /** The identifier for the instance. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the instance. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInstanceResponseSchema: Schema<CreateInstanceResponse> = s.object<CreateInstanceResponse>(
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
