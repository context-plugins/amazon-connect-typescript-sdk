import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagValue = {
  /** The tag key in the tag filter value. */
  key?: string;
  /** The tag value in the tag filter value. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagValueSchema: Schema<TagValue> = s.object<TagValue>(
  {
    key: s.optional(s.string()),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
