import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ContactInteractionTypeListEvaluationFormAiVersions = {
  Agent: "AGENT",
  Automated: "AUTOMATED",
  Customer: "CUSTOMER",
} as const;
export type ContactInteractionTypeListEvaluationFormAiVersions =
  | (typeof ContactInteractionTypeListEvaluationFormAiVersions)[keyof typeof ContactInteractionTypeListEvaluationFormAiVersions]
  | (string & {});

export const contactInteractionTypeListEvaluationFormAiVersionsSchema: EnumSchema<ContactInteractionTypeListEvaluationFormAiVersions> =
  s.enumOf<ContactInteractionTypeListEvaluationFormAiVersions>(
    ContactInteractionTypeListEvaluationFormAiVersions,
  );
