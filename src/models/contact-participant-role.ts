import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The role of the contact participant. */
export const ContactParticipantRole = {
  Agent: "AGENT",
  System: "SYSTEM",
  CustomBot: "CUSTOM_BOT",
  Customer: "CUSTOMER",
} as const;
export type ContactParticipantRole =
  | (typeof ContactParticipantRole)[keyof typeof ContactParticipantRole]
  | (string & {});

export const contactParticipantRoleSchema: EnumSchema<ContactParticipantRole> =
  s.enumOf<ContactParticipantRole>(ContactParticipantRole);
