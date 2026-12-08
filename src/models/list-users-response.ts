import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userSummarySchema, type UserSummary } from "./user-summary.js";

export type ListUsersResponse = {
  /** Information about the users. */
  userSummaryList?: UserSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUsersResponseSchema: Schema<ListUsersResponse> = s.object<ListUsersResponse>(
  {
    userSummaryList: s.optional(s.array(s.lazy(() => userSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      userSummaryList: "UserSummaryList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
