import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateUserHierarchyGroupResponse = {
  /** The identifier of the hierarchy group. */
  hierarchyGroupId?: string;
  /** The Amazon Resource Name (ARN) of the hierarchy group. */
  hierarchyGroupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createUserHierarchyGroupResponseSchema: Schema<CreateUserHierarchyGroupResponse> =
  s.object<CreateUserHierarchyGroupResponse>(
    {
      hierarchyGroupId: s.optional(s.string()),
      hierarchyGroupArn: s.optional(s.string()),
      _keysMap: {
        hierarchyGroupId: "HierarchyGroupId",
        hierarchyGroupArn: "HierarchyGroupArn",
      },
    },
    { additionalProperties: s.json() },
  );
