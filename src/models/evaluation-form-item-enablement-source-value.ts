import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationFormItemEnablementSourceValue = {
  /** A type of source item value. @default "OPTION_REF_ID" */
  type?: "OPTION_REF_ID";
  /** A referenceId of the source value. */
  refId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormItemEnablementSourceValueSchema: Schema<EvaluationFormItemEnablementSourceValue> =
  s.object<EvaluationFormItemEnablementSourceValue>(
    {
      type: s.defaulted(s.literal("OPTION_REF_ID"), "OPTION_REF_ID"),
      refId: s.optional(s.string()),
      _keysMap: {
        type: "Type",
        refId: "RefId",
      },
    },
    { additionalProperties: s.json() },
  );
