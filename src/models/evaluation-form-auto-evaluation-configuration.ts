import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationFormAutoEvaluationConfiguration = {
  /** When automated evaluation is enabled. */
  enabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormAutoEvaluationConfigurationSchema: Schema<EvaluationFormAutoEvaluationConfiguration> =
  s.object<EvaluationFormAutoEvaluationConfiguration>(
    {
      enabled: s.boolean(),
      _keysMap: {
        enabled: "Enabled",
      },
    },
    { additionalProperties: s.json() },
  );
