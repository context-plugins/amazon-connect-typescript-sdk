import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hierarchyStructureSchema, type HierarchyStructure } from "./hierarchy-structure.js";

export type DescribeUserHierarchyStructureResponse = {
  hierarchyStructure?: HierarchyStructure;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeUserHierarchyStructureResponseSchema: Schema<DescribeUserHierarchyStructureResponse> =
  s.object<DescribeUserHierarchyStructureResponse>(
    {
      hierarchyStructure: s.optional(s.lazy(() => hierarchyStructureSchema)),
      _keysMap: {
        hierarchyStructure: "HierarchyStructure",
      },
    },
    { additionalProperties: s.json() },
  );
