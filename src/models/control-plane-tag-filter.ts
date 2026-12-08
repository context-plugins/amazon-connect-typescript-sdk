import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagConditionSchema, type TagCondition } from "./tag-condition.js";

export type ControlPlaneTagFilter = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: TagCondition[][];
  /** A list of conditions which would be applied together with an AND condition. */
  andConditions?: TagCondition[];
  tagCondition?: TagCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const controlPlaneTagFilterSchema: Schema<ControlPlaneTagFilter> = s.object<ControlPlaneTagFilter>(
  {
    orConditions: s.optional(s.array(s.array(s.lazy(() => tagConditionSchema)))),
    andConditions: s.optional(s.array(s.lazy(() => tagConditionSchema))),
    tagCondition: s.optional(s.lazy(() => tagConditionSchema)),
    _keysMap: {
      orConditions: "OrConditions",
      andConditions: "AndConditions",
      tagCondition: "TagCondition",
    },
  },
  { additionalProperties: s.json() },
);
