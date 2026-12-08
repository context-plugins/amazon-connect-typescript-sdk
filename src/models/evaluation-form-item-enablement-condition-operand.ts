import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormItemEnablementConditionSchema,
  type EvaluationFormItemEnablementCondition,
} from "./evaluation-form-item-enablement-condition.js";
import {
  evaluationFormItemEnablementExpressionSchema,
  type EvaluationFormItemEnablementExpression,
} from "./evaluation-form-item-enablement-expression.js";

/** Exactly one member is set. */
export type EvaluationFormItemEnablementConditionOperand = {
  expression?: EvaluationFormItemEnablementExpression;
  condition?: EvaluationFormItemEnablementCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormItemEnablementConditionOperandSchema: Schema<EvaluationFormItemEnablementConditionOperand> =
  s.object<EvaluationFormItemEnablementConditionOperand>(
    {
      expression: s.optional(s.lazy(() => evaluationFormItemEnablementExpressionSchema)),
      condition: s.optional(s.lazy(() => evaluationFormItemEnablementConditionSchema)),
      _keysMap: {
        expression: "Expression",
        condition: "Condition",
      },
    },
    { additionalProperties: s.json() },
  );
