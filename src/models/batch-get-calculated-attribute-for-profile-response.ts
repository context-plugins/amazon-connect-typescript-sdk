import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetCalculatedAttributeForProfileErrorSchema,
  type BatchGetCalculatedAttributeForProfileError,
} from "./batch-get-calculated-attribute-for-profile-error.js";
import {
  calculatedAttributeValueSchema,
  type CalculatedAttributeValue,
} from "./calculated-attribute-value.js";
import { conditionOverridesSchema, type ConditionOverrides } from "./condition-overrides.js";

export type BatchGetCalculatedAttributeForProfileResponse = {
  /** List of errors for calculated attribute values that could not be retrieved. */
  errors?: BatchGetCalculatedAttributeForProfileError[];
  /** List of calculated attribute values retrieved. */
  calculatedAttributeValues?: CalculatedAttributeValue[];
  conditionOverrides?: ConditionOverrides;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetCalculatedAttributeForProfileResponseSchema: Schema<BatchGetCalculatedAttributeForProfileResponse> =
  s.object<BatchGetCalculatedAttributeForProfileResponse>(
    {
      errors: s.optional(s.array(s.lazy(() => batchGetCalculatedAttributeForProfileErrorSchema))),
      calculatedAttributeValues: s.optional(s.array(s.lazy(() => calculatedAttributeValueSchema))),
      conditionOverrides: s.optional(s.lazy(() => conditionOverridesSchema)),
      _keysMap: {
        errors: "Errors",
        calculatedAttributeValues: "CalculatedAttributeValues",
        conditionOverrides: "ConditionOverrides",
      },
    },
    { additionalProperties: s.json() },
  );
