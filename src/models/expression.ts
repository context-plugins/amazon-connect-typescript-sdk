import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeConditionSchema, type AttributeCondition } from "./attribute-condition.js";

export type Expression = {
  attributeCondition?: AttributeCondition;
  /** List of routing expressions which will be AND-ed together. */
  andExpression?: Expression[];
  /** List of routing expressions which will be OR-ed together. */
  orExpression?: Expression[];
  notAttributeCondition?: AttributeCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expressionSchema: Schema<Expression> = s.object<Expression>(
  {
    attributeCondition: s.optional(s.lazy(() => attributeConditionSchema)),
    andExpression: s.optional(s.array(s.lazy(() => expressionSchema))),
    orExpression: s.optional(s.array(s.lazy(() => expressionSchema))),
    notAttributeCondition: s.optional(s.lazy(() => attributeConditionSchema)),
    _keysMap: {
      attributeCondition: "AttributeCondition",
      andExpression: "AndExpression",
      orExpression: "OrExpression",
      notAttributeCondition: "NotAttributeCondition",
    },
  },
  { additionalProperties: s.json() },
);
