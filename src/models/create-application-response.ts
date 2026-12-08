import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateApplicationResponse = {
  /** The Amazon Resource Name (ARN) of the Application. */
  arn?: string;
  /** A unique identifier for the Application. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createApplicationResponseSchema: Schema<CreateApplicationResponse> =
  s.object<CreateApplicationResponse>(
    {
      arn: s.optional(s.string()),
      id: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        id: "Id",
      },
    },
    { additionalProperties: s.json() },
  );
