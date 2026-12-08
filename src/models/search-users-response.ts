import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userSearchSummarySchema, type UserSearchSummary } from "./user-search-summary.js";

export type SearchUsersResponse = {
  /** Information about the users. */
  users?: UserSearchSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The total number of users who matched your search query. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchUsersResponseSchema: Schema<SearchUsersResponse> = s.object<SearchUsersResponse>(
  {
    users: s.optional(s.array(s.lazy(() => userSearchSummarySchema))),
    nextToken: s.optional(s.string()),
    approximateTotalCount: s.optional(s.int()),
    _keysMap: {
      users: "Users",
      nextToken: "NextToken",
      approximateTotalCount: "ApproximateTotalCount",
    },
  },
  { additionalProperties: s.json() },
);
