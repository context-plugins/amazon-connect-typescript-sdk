import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchGetProfileErrorSchema, type BatchGetProfileError } from "./batch-get-profile-error.js";
import { profileSchema, type Profile } from "./profile.js";

export type BatchGetProfileResponse = {
  /** For information about the errors that are common to all actions, see Common Errors. */
  errors?: BatchGetProfileError[];
  /** Array of Profile Objects. */
  profiles?: Profile[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetProfileResponseSchema: Schema<BatchGetProfileResponse> =
  s.object<BatchGetProfileResponse>(
    {
      errors: s.optional(s.array(s.lazy(() => batchGetProfileErrorSchema))),
      profiles: s.optional(s.array(s.lazy(() => profileSchema))),
      _keysMap: {
        errors: "Errors",
        profiles: "Profiles",
      },
    },
    { additionalProperties: s.json() },
  );
