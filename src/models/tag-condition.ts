import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagCondition = {
  /** The tag key in the tag condition. */
  tagKey?: string;
  /** The tag value in the tag condition. */
  tagValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagConditionSchema: Schema<TagCondition> = s.object<TagCondition>(
  {
    tagKey: s.optional(s.string()),
    tagValue: s.optional(s.string()),
    _keysMap: {
      tagKey: "TagKey",
      tagValue: "TagValue",
    },
  },
  { additionalProperties: s.json() },
);
