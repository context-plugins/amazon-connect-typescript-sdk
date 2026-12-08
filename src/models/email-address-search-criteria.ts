import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type EmailAddressSearchCriteria = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: EmailAddressSearchCriteria[];
  /** A list of conditions which would be applied together with an AND condition. */
  andConditions?: EmailAddressSearchCriteria[];
  stringCondition?: StringCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailAddressSearchCriteriaSchema: Schema<EmailAddressSearchCriteria> =
  s.object<EmailAddressSearchCriteria>(
    {
      orConditions: s.optional(s.array(s.lazy(() => emailAddressSearchCriteriaSchema))),
      andConditions: s.optional(s.array(s.lazy(() => emailAddressSearchCriteriaSchema))),
      stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andConditions: "AndConditions",
        stringCondition: "StringCondition",
      },
    },
    { additionalProperties: s.json() },
  );
