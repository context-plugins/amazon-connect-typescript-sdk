import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormItemEnablementConditionOperandSchema,
  type EvaluationFormItemEnablementConditionOperand,
} from "./evaluation-form-item-enablement-condition-operand.js";
import {
  operatorAmazonConnectServiceContactEvaluationsApiSchema,
  type OperatorAmazonConnectServiceContactEvaluationsApi,
} from "./operator-amazon-connect-service-contact-evaluations-api.js";

export type EvaluationFormItemEnablementCondition = {
  /** Operands of the enablement condition. */
  operands: EvaluationFormItemEnablementConditionOperand[];
  /** The operator to be used to be applied to operands if more than one provided. */
  operator?: OperatorAmazonConnectServiceContactEvaluationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormItemEnablementConditionSchema: Schema<EvaluationFormItemEnablementCondition> =
  s.object<EvaluationFormItemEnablementCondition>(
    {
      operands: s.array(s.lazy(() => evaluationFormItemEnablementConditionOperandSchema)),
      operator: s.optional(s.lazy(() => operatorAmazonConnectServiceContactEvaluationsApiSchema)),
      _keysMap: {
        operands: "Operands",
        operator: "Operator",
      },
    },
    { additionalProperties: s.json() },
  );
