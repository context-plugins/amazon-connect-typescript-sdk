import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { profileSchema, type Profile } from "./profile.js";

export type SearchProfilesResponse = {
  /** The list of Profiles matching the search criteria. */
  items?: Profile[];
  /** The pagination token from the previous SearchProfiles API call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchProfilesResponseSchema: Schema<SearchProfilesResponse> = s.object<SearchProfilesResponse>(
  {
    items: s.optional(s.array(s.lazy(() => profileSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
