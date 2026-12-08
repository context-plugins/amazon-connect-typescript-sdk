import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hierarchyGroupSummarySchema, type HierarchyGroupSummary } from "./hierarchy-group-summary.js";

export type ListUserHierarchyGroupsResponse = {
  /** Information about the hierarchy groups. */
  userHierarchyGroupSummaryList?: HierarchyGroupSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUserHierarchyGroupsResponseSchema: Schema<ListUserHierarchyGroupsResponse> =
  s.object<ListUserHierarchyGroupsResponse>(
    {
      userHierarchyGroupSummaryList: s.optional(s.array(s.lazy(() => hierarchyGroupSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        userHierarchyGroupSummaryList: "UserHierarchyGroupSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
