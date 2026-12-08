import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { controlPlaneTagFilterSchema, type ControlPlaneTagFilter } from "./control-plane-tag-filter.js";

export type TestCaseSearchFilter = {
  tagFilter?: ControlPlaneTagFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testCaseSearchFilterSchema: Schema<TestCaseSearchFilter> = s.object<TestCaseSearchFilter>(
  {
    tagFilter: s.optional(s.lazy(() => controlPlaneTagFilterSchema)),
    _keysMap: {
      tagFilter: "TagFilter",
    },
  },
  { additionalProperties: s.json() },
);
