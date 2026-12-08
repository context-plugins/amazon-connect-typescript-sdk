import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeKeySchema, type AttributeKey } from "./attribute-key.js";
import {
  comparisonTypeContactEvaluationAttributeConditionSchema,
  type ComparisonTypeContactEvaluationAttributeCondition,
} from "./comparison-type-contact-evaluation-attribute-condition.js";
import {
  contactEvaluationAttributeValueSchema,
  type ContactEvaluationAttributeValue,
} from "./contact-evaluation-attribute-value.js";

export type ContactEvaluationAttributeCondition = {
  /** The key of the attribute. */
  attributeKey?: AttributeKey;
  attributeValue?: ContactEvaluationAttributeValue;
  /** The comparison type for the condition. */
  comparisonType?: ComparisonTypeContactEvaluationAttributeCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactEvaluationAttributeConditionSchema: Schema<ContactEvaluationAttributeCondition> =
  s.object<ContactEvaluationAttributeCondition>(
    {
      attributeKey: s.optional(s.lazy(() => attributeKeySchema)),
      attributeValue: s.optional(s.lazy(() => contactEvaluationAttributeValueSchema)),
      comparisonType: s.optional(s.lazy(() => comparisonTypeContactEvaluationAttributeConditionSchema)),
      _keysMap: {
        attributeKey: "AttributeKey",
        attributeValue: "AttributeValue",
        comparisonType: "ComparisonType",
      },
    },
    { additionalProperties: s.json() },
  );
