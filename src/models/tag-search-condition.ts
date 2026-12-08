import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagKeyComparisonTypeSchema, type TagKeyComparisonType } from "./tag-key-comparison-type.js";
import { tagValueComparisonTypeSchema, type TagValueComparisonType } from "./tag-value-comparison-type.js";

export type TagSearchCondition = {
  /** The tag key used in the tag search condition. */
  tagKey?: string;
  /** The tag value used in the tag search condition. */
  tagValue?: string;
  /** The type of comparison to be made when evaluating the tag key in tag search condition. */
  tagKeyComparisonType?: TagKeyComparisonType;
  /** The type of comparison to be made when evaluating the tag value in tag search condition. */
  tagValueComparisonType?: TagValueComparisonType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagSearchConditionSchema: Schema<TagSearchCondition> = s.object<TagSearchCondition>(
  {
    tagKey: s.optional(s.string()),
    tagValue: s.optional(s.string()),
    tagKeyComparisonType: s.optional(s.lazy(() => tagKeyComparisonTypeSchema)),
    tagValueComparisonType: s.optional(s.lazy(() => tagValueComparisonTypeSchema)),
  },
  { additionalProperties: s.json() },
);
