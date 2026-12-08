import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userDataSchema, type UserData } from "./user-data.js";

export type GetCurrentUserDataResponse = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** A list of the user data that is returned. */
  userDataList?: UserData[];
  /** The total count of the result, regardless of the current page size. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCurrentUserDataResponseSchema: Schema<GetCurrentUserDataResponse> =
  s.object<GetCurrentUserDataResponse>(
    {
      nextToken: s.optional(s.string()),
      userDataList: s.optional(s.array(s.lazy(() => userDataSchema))),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        nextToken: "NextToken",
        userDataList: "UserDataList",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
