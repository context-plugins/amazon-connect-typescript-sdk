import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagValueSchema, type TagValue } from "./tag-value.js";

/** Exactly one member is set. */
export type TagFilter = {
  equalTo?: TagValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagFilterSchema: Schema<TagFilter> = s.object<TagFilter>(
  {
    equalTo: s.optional(s.lazy(() => tagValueSchema)),
  },
  { additionalProperties: s.json() },
);
