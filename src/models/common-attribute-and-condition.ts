import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagConditionSchema, type TagCondition } from "./tag-condition.js";

export type CommonAttributeAndCondition = {
  /** A leaf node condition which can be used to specify a tag condition. */
  tagConditions?: TagCondition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commonAttributeAndConditionSchema: Schema<CommonAttributeAndCondition> =
  s.object<CommonAttributeAndCondition>(
    {
      tagConditions: s.optional(s.array(s.lazy(() => tagConditionSchema))),
      _keysMap: {
        tagConditions: "TagConditions",
      },
    },
    { additionalProperties: s.json() },
  );
