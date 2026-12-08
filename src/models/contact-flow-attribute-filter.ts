import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactFlowAttributeAndConditionSchema,
  type ContactFlowAttributeAndCondition,
} from "./contact-flow-attribute-and-condition.js";
import {
  contactFlowTypeConditionSchema,
  type ContactFlowTypeCondition,
} from "./contact-flow-type-condition.js";
import { tagConditionSchema, type TagCondition } from "./tag-condition.js";

export type ContactFlowAttributeFilter = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: ContactFlowAttributeAndCondition[];
  andCondition?: ContactFlowAttributeAndCondition;
  tagCondition?: TagCondition;
  contactFlowTypeCondition?: ContactFlowTypeCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowAttributeFilterSchema: Schema<ContactFlowAttributeFilter> =
  s.object<ContactFlowAttributeFilter>(
    {
      orConditions: s.optional(s.array(s.lazy(() => contactFlowAttributeAndConditionSchema))),
      andCondition: s.optional(s.lazy(() => contactFlowAttributeAndConditionSchema)),
      tagCondition: s.optional(s.lazy(() => tagConditionSchema)),
      contactFlowTypeCondition: s.optional(s.lazy(() => contactFlowTypeConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andCondition: "AndCondition",
        tagCondition: "TagCondition",
        contactFlowTypeCondition: "ContactFlowTypeCondition",
      },
    },
    { additionalProperties: s.json() },
  );
