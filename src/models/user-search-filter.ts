import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { controlPlaneTagFilterSchema, type ControlPlaneTagFilter } from "./control-plane-tag-filter.js";
import {
  controlPlaneUserAttributeFilterSchema,
  type ControlPlaneUserAttributeFilter,
} from "./control-plane-user-attribute-filter.js";

export type UserSearchFilter = {
  tagFilter?: ControlPlaneTagFilter;
  userAttributeFilter?: ControlPlaneUserAttributeFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userSearchFilterSchema: Schema<UserSearchFilter> = s.object<UserSearchFilter>(
  {
    tagFilter: s.optional(s.lazy(() => controlPlaneTagFilterSchema)),
    userAttributeFilter: s.optional(s.lazy(() => controlPlaneUserAttributeFilterSchema)),
    _keysMap: {
      tagFilter: "TagFilter",
      userAttributeFilter: "UserAttributeFilter",
    },
  },
  { additionalProperties: s.json() },
);
