import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Determines the type of the profile. */
export const ProfileTypeDomainsProfilesRequest = {
  AccountProfile: "ACCOUNT_PROFILE",
  Profile: "PROFILE",
} as const;
export type ProfileTypeDomainsProfilesRequest =
  | (typeof ProfileTypeDomainsProfilesRequest)[keyof typeof ProfileTypeDomainsProfilesRequest]
  | (string & {});

export const profileTypeDomainsProfilesRequestSchema: EnumSchema<ProfileTypeDomainsProfilesRequest> =
  s.enumOf<ProfileTypeDomainsProfilesRequest>(ProfileTypeDomainsProfilesRequest);
