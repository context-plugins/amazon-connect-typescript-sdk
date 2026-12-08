import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProfileQueryFailures = {
  /** The profile id the failure belongs to. */
  profileId: string;
  /** A message describing the failure. */
  message: string;
  /** The status describing the failure. */
  status?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileQueryFailuresSchema: Schema<ProfileQueryFailures> = s.object<ProfileQueryFailures>(
  {
    profileId: s.string(),
    message: s.string(),
    status: s.optional(s.int()),
    _keysMap: {
      profileId: "ProfileId",
      message: "Message",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
