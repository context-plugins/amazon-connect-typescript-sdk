import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationFormItemEnablementSource = {
  /** A type of source item. @default "QUESTION_REF_ID" */
  type?: "QUESTION_REF_ID";
  /** A referenceId of the source item. */
  refId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormItemEnablementSourceSchema: Schema<EvaluationFormItemEnablementSource> =
  s.object<EvaluationFormItemEnablementSource>(
    {
      type: s.defaulted(s.literal("QUESTION_REF_ID"), "QUESTION_REF_ID"),
      refId: s.optional(s.string()),
      _keysMap: {
        type: "Type",
        refId: "RefId",
      },
    },
    { additionalProperties: s.json() },
  );
