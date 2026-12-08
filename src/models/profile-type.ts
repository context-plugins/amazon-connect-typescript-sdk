import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the profile. */
export const ProfileType = {
  AccountProfile: "ACCOUNT_PROFILE",
  Profile: "PROFILE",
} as const;
export type ProfileType = (typeof ProfileType)[keyof typeof ProfileType] | (string & {});

export const profileTypeSchema: EnumSchema<ProfileType> = s.enumOf<ProfileType>(ProfileType);
