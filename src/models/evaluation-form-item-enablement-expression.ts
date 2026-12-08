import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparatorSchema, type Comparator } from "./comparator.js";
import {
  evaluationFormItemEnablementSourceValueSchema,
  type EvaluationFormItemEnablementSourceValue,
} from "./evaluation-form-item-enablement-source-value.js";
import {
  evaluationFormItemEnablementSourceSchema,
  type EvaluationFormItemEnablementSource,
} from "./evaluation-form-item-enablement-source.js";

export type EvaluationFormItemEnablementExpression = {
  source: EvaluationFormItemEnablementSource;
  /** A list of values from source item. */
  values: EvaluationFormItemEnablementSourceValue[];
  /** A comparator to be used against list of values. */
  comparator: Comparator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormItemEnablementExpressionSchema: Schema<EvaluationFormItemEnablementExpression> =
  s.object<EvaluationFormItemEnablementExpression>(
    {
      source: evaluationFormItemEnablementSourceSchema,
      values: s.array(s.lazy(() => evaluationFormItemEnablementSourceValueSchema)),
      comparator: comparatorSchema,
      _keysMap: {
        source: "Source",
        values: "Values",
        comparator: "Comparator",
      },
    },
    { additionalProperties: s.json() },
  );
