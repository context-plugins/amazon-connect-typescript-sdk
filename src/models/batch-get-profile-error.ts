import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetProfileError = {
  /** Status code for why a specific profile failed. */
  code: string;
  /** Message describing why a specific profile failed. */
  message: string;
  /** The profile id that failed. */
  profileId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetProfileErrorSchema: Schema<BatchGetProfileError> = s.object<BatchGetProfileError>(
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
