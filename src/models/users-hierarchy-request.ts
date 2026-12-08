import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UsersHierarchyRequest = {
  /** The identifier of the hierarchy group. */
  hierarchyGroupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersHierarchyRequestSchema: Schema<UsersHierarchyRequest> = s.object<UsersHierarchyRequest>(
  {
    hierarchyGroupId: s.optional(s.string()),
    _keysMap: {
      hierarchyGroupId: "HierarchyGroupId",
    },
  },
  { additionalProperties: s.json() },
);
