import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactEvaluationAttributeAndConditionSchema,
  type ContactEvaluationAttributeAndCondition,
} from "./contact-evaluation-attribute-and-condition.js";
import {
  contactEvaluationAttributeConditionSchema,
  type ContactEvaluationAttributeCondition,
} from "./contact-evaluation-attribute-condition.js";
import { tagConditionSchema, type TagCondition } from "./tag-condition.js";

export type ContactEvaluationAttributeFilter = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: ContactEvaluationAttributeAndCondition[];
  andCondition?: ContactEvaluationAttributeAndCondition;
  tagCondition?: TagCondition;
  contactEvaluationAttributeCondition?: ContactEvaluationAttributeCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactEvaluationAttributeFilterSchema: Schema<ContactEvaluationAttributeFilter> =
  s.object<ContactEvaluationAttributeFilter>(
    {
      orConditions: s.optional(s.array(s.lazy(() => contactEvaluationAttributeAndConditionSchema))),
      andCondition: s.optional(s.lazy(() => contactEvaluationAttributeAndConditionSchema)),
      tagCondition: s.optional(s.lazy(() => tagConditionSchema)),
      contactEvaluationAttributeCondition: s.optional(
        s.lazy(() => contactEvaluationAttributeConditionSchema),
      ),
      _keysMap: {
        orConditions: "OrConditions",
        andCondition: "AndCondition",
        tagCondition: "TagCondition",
        contactEvaluationAttributeCondition: "ContactEvaluationAttributeCondition",
      },
    },
    { additionalProperties: s.json() },
  );
