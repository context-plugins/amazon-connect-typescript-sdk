import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userProficiencySchema, type UserProficiency } from "./user-proficiency.js";

export type ListUserProficienciesResponse = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Information about the user proficiencies. */
  userProficiencyList?: UserProficiency[];
  /** The last time that the user's proficiencies are were modified. */
  lastModifiedTime?: Date;
  /** The region in which a user's proficiencies were last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUserProficienciesResponseSchema: Schema<ListUserProficienciesResponse> =
  s.object<ListUserProficienciesResponse>(
    {
      nextToken: s.optional(s.string()),
      userProficiencyList: s.optional(s.array(s.lazy(() => userProficiencySchema))),
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      _keysMap: {
        nextToken: "NextToken",
        userProficiencyList: "UserProficiencyList",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedRegion: "LastModifiedRegion",
      },
    },
    { additionalProperties: s.json() },
  );
