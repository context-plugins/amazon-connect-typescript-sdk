import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { profileSchema, type Profile } from "./profile.js";
import { queryResultSchema, type QueryResult } from "./query-result.js";

export type ProfileQueryResult = {
  /** The profile id the result belongs to. */
  profileId: string;
  /** Describes whether the profile was absent or present in the segment. */
  queryResult: QueryResult;
  profile?: Profile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileQueryResultSchema: Schema<ProfileQueryResult> = s.object<ProfileQueryResult>(
  {
    profileId: s.string(),
    queryResult: queryResultSchema,
    profile: s.optional(s.lazy(() => profileSchema)),
    _keysMap: {
      profileId: "ProfileId",
      queryResult: "QueryResult",
      profile: "Profile",
    },
  },
  { additionalProperties: s.json() },
);
