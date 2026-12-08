import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formLanguageSchema, type FormLanguage } from "./form-language.js";

export type EvaluationFormLanguageConfiguration = {
  /** The language for the evaluation form. */
  formLanguage?: FormLanguage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormLanguageConfigurationSchema: Schema<EvaluationFormLanguageConfiguration> =
  s.object<EvaluationFormLanguageConfiguration>(
    {
      formLanguage: s.optional(s.lazy(() => formLanguageSchema)),
      _keysMap: {
        formLanguage: "FormLanguage",
      },
    },
    { additionalProperties: s.json() },
  );
