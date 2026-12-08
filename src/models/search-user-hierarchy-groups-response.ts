import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hierarchyGroupSchema, type HierarchyGroup } from "./hierarchy-group.js";

export type SearchUserHierarchyGroupsResponse = {
  /** Information about the userHierarchyGroups. */
  userHierarchyGroups?: HierarchyGroup[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The total number of userHierarchyGroups which matched your search query. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchUserHierarchyGroupsResponseSchema: Schema<SearchUserHierarchyGroupsResponse> =
  s.object<SearchUserHierarchyGroupsResponse>(
    {
      userHierarchyGroups: s.optional(s.array(s.lazy(() => hierarchyGroupSchema))),
      nextToken: s.optional(s.string()),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        userHierarchyGroups: "UserHierarchyGroups",
        nextToken: "NextToken",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
