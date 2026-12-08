import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commonAttributeAndConditionSchema,
  type CommonAttributeAndCondition,
} from "./common-attribute-and-condition.js";
import { tagConditionSchema, type TagCondition } from "./tag-condition.js";

export type ControlPlaneAttributeFilter = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: CommonAttributeAndCondition[];
  andCondition?: CommonAttributeAndCondition;
  tagCondition?: TagCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const controlPlaneAttributeFilterSchema: Schema<ControlPlaneAttributeFilter> =
  s.object<ControlPlaneAttributeFilter>(
    {
      orConditions: s.optional(s.array(s.lazy(() => commonAttributeAndConditionSchema))),
      andCondition: s.optional(s.lazy(() => commonAttributeAndConditionSchema)),
      tagCondition: s.optional(s.lazy(() => tagConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andCondition: "AndCondition",
        tagCondition: "TagCondition",
      },
    },
    { additionalProperties: s.json() },
  );
