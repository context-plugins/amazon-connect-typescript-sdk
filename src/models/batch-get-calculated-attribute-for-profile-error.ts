import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetCalculatedAttributeForProfileError = {
  /** Status code for why a specific profile and calculated attribute failed. */
  code: string;
  /** Message describing why a specific profile and calculated attribute failed. */
  message: string;
  /** The profile id that failed. */
  profileId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetCalculatedAttributeForProfileErrorSchema: Schema<BatchGetCalculatedAttributeForProfileError> =
  s.object<BatchGetCalculatedAttributeForProfileError>(
    {
      code: s.string(),
      message: s.string(),
      profileId: s.string(),
      _keysMap: {
        code: "Code",
        message: "Message",
        profileId: "ProfileId",
      },
    },
    { additionalProperties: s.json() },
  );
