import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactInteractionTypeSchema, type ContactInteractionType } from "./contact-interaction-type.js";

export type EvaluationFormTargetConfiguration = {
  /** The contact interaction type for this evaluation form. */
  contactInteractionType: ContactInteractionType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormTargetConfigurationSchema: Schema<EvaluationFormTargetConfiguration> =
  s.object<EvaluationFormTargetConfiguration>(
    {
      contactInteractionType: contactInteractionTypeSchema,
      _keysMap: {
        contactInteractionType: "ContactInteractionType",
      },
    },
    { additionalProperties: s.json() },
  );
