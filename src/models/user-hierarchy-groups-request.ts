import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserHierarchyGroupsRequest = {
  /** The name of the user hierarchy group. Must not be more than 100 characters. */
  name: string;
  /**
   * The identifier for the parent hierarchy group. The user hierarchy is created at level one if
   * the parent group ID is null.
   */
  parentGroupId?: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userHierarchyGroupsRequestSchema: Schema<UserHierarchyGroupsRequest> =
  s.object<UserHierarchyGroupsRequest>(
    {
      name: s.string(),
      parentGroupId: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        name: "Name",
        parentGroupId: "ParentGroupId",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
