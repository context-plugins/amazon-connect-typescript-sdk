import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagConditionSchema, type TagCondition } from "./tag-condition.js";

export type RuleAttributeAndCondition = {
  /** A list of tag conditions that need to be applied with AND condition. */
  tagConditions?: TagCondition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleAttributeAndConditionSchema: Schema<RuleAttributeAndCondition> =
  s.object<RuleAttributeAndCondition>(
    {
      tagConditions: s.optional(s.array(s.lazy(() => tagConditionSchema))),
      _keysMap: {
        tagConditions: "TagConditions",
      },
    },
    { additionalProperties: s.json() },
  );
