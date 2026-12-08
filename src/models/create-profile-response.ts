import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateProfileResponse = {
  /** The unique identifier of a customer profile. */
  profileId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProfileResponseSchema: Schema<CreateProfileResponse> = s.object<CreateProfileResponse>(
  {
    profileId: s.string(),
    _keysMap: {
      profileId: "ProfileId",
    },
  },
  { additionalProperties: s.json() },
);
