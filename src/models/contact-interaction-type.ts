import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The contact interaction type for this evaluation form. */
export const ContactInteractionType = {
  Agent: "AGENT",
  Automated: "AUTOMATED",
  Customer: "CUSTOMER",
} as const;
export type ContactInteractionType =
  | (typeof ContactInteractionType)[keyof typeof ContactInteractionType]
  | (string & {});

export const contactInteractionTypeSchema: EnumSchema<ContactInteractionType> =
  s.enumOf<ContactInteractionType>(ContactInteractionType);
