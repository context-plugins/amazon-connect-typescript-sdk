import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactFlowTypeConditionSchema,
  type ContactFlowTypeCondition,
} from "./contact-flow-type-condition.js";
import { tagConditionSchema, type TagCondition } from "./tag-condition.js";

export type ContactFlowAttributeAndCondition = {
  /** Tag-based conditions for contact flow filtering. */
  tagConditions?: TagCondition[];
  contactFlowTypeCondition?: ContactFlowTypeCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowAttributeAndConditionSchema: Schema<ContactFlowAttributeAndCondition> =
  s.object<ContactFlowAttributeAndCondition>(
    {
      tagConditions: s.optional(s.array(s.lazy(() => tagConditionSchema))),
      contactFlowTypeCondition: s.optional(s.lazy(() => contactFlowTypeConditionSchema)),
      _keysMap: {
        tagConditions: "TagConditions",
        contactFlowTypeCondition: "ContactFlowTypeCondition",
      },
    },
    { additionalProperties: s.json() },
  );
