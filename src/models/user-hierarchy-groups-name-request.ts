import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserHierarchyGroupsNameRequest = {
  /** The name of the hierarchy group. Must not be more than 100 characters. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userHierarchyGroupsNameRequestSchema: Schema<UserHierarchyGroupsNameRequest> =
  s.object<UserHierarchyGroupsNameRequest>(
    {
      name: s.string(),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
