import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteProfileObjectResponse = {
  /** A message that indicates the delete request is done. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteProfileObjectResponseSchema: Schema<DeleteProfileObjectResponse> =
  s.object<DeleteProfileObjectResponse>(
    {
      message: s.optional(s.string()),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
