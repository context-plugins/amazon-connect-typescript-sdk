import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactEvaluationAttributeConditionSchema,
  type ContactEvaluationAttributeCondition,
} from "./contact-evaluation-attribute-condition.js";
import { tagConditionSchema, type TagCondition } from "./tag-condition.js";

export type ContactEvaluationAttributeAndCondition = {
  /** A list of tag conditions to apply. */
  tagConditions?: TagCondition[];
  /** A list of attribute conditions to apply. */
  attributeConditions?: ContactEvaluationAttributeCondition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactEvaluationAttributeAndConditionSchema: Schema<ContactEvaluationAttributeAndCondition> =
  s.object<ContactEvaluationAttributeAndCondition>(
    {
      tagConditions: s.optional(s.array(s.lazy(() => tagConditionSchema))),
      attributeConditions: s.optional(s.array(s.lazy(() => contactEvaluationAttributeConditionSchema))),
      _keysMap: {
        tagConditions: "TagConditions",
        attributeConditions: "AttributeConditions",
      },
    },
    { additionalProperties: s.json() },
  );
