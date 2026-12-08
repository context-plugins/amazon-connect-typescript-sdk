import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { controlPlaneTagFilterSchema, type ControlPlaneTagFilter } from "./control-plane-tag-filter.js";

export type SecurityProfilesSearchFilter = {
  tagFilter?: ControlPlaneTagFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityProfilesSearchFilterSchema: Schema<SecurityProfilesSearchFilter> =
  s.object<SecurityProfilesSearchFilter>(
    {
      tagFilter: s.optional(s.lazy(() => controlPlaneTagFilterSchema)),
      _keysMap: {
        tagFilter: "TagFilter",
      },
    },
    { additionalProperties: s.json() },
  );
