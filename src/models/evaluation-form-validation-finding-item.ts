import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationFormValidationFindingItem = {
  /** The identifier of the evaluation form item (question or section) affected by the finding. */
  refId?: string;
  /** The specific property of the evaluation form item that the finding relates to. */
  property?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormValidationFindingItemSchema: Schema<EvaluationFormValidationFindingItem> =
  s.object<EvaluationFormValidationFindingItem>(
    {
      refId: s.optional(s.string()),
      property: s.optional(s.string()),
      _keysMap: {
        refId: "RefId",
        property: "Property",
      },
    },
    { additionalProperties: s.json() },
  );
