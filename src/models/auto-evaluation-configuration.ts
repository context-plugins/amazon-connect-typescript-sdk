import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutoEvaluationConfiguration = {
  /** Whether automated evaluations are enabled. */
  enabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoEvaluationConfigurationSchema: Schema<AutoEvaluationConfiguration> =
  s.object<AutoEvaluationConfiguration>(
    {
      enabled: s.boolean(),
      _keysMap: {
        enabled: "Enabled",
      },
    },
    { additionalProperties: s.json() },
  );
