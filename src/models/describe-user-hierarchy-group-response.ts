import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hierarchyGroupSchema, type HierarchyGroup } from "./hierarchy-group.js";

export type DescribeUserHierarchyGroupResponse = {
  hierarchyGroup?: HierarchyGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeUserHierarchyGroupResponseSchema: Schema<DescribeUserHierarchyGroupResponse> =
  s.object<DescribeUserHierarchyGroupResponse>(
    {
      hierarchyGroup: s.optional(s.lazy(() => hierarchyGroupSchema)),
      _keysMap: {
        hierarchyGroup: "HierarchyGroup",
      },
    },
    { additionalProperties: s.json() },
  );
