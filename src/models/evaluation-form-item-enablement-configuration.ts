import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { defaultActionSchema, type DefaultAction } from "./default-action.js";
import {
  evaluationFormItemEnablementConditionSchema,
  type EvaluationFormItemEnablementCondition,
} from "./evaluation-form-item-enablement-condition.js";

export type EvaluationFormItemEnablementConfiguration = {
  condition: EvaluationFormItemEnablementCondition;
  /** An enablement action that if condition is satisfied. */
  action: Action;
  /** An enablement action that if condition is not satisfied. */
  defaultAction?: DefaultAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormItemEnablementConfigurationSchema: Schema<EvaluationFormItemEnablementConfiguration> =
  s.object<EvaluationFormItemEnablementConfiguration>(
    {
      condition: evaluationFormItemEnablementConditionSchema,
      action: actionSchema,
      defaultAction: s.optional(s.lazy(() => defaultActionSchema)),
      _keysMap: {
        condition: "Condition",
        action: "Action",
        defaultAction: "DefaultAction",
      },
    },
    { additionalProperties: s.json() },
  );
