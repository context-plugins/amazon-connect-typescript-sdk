import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The role of the participant being added. */
export const ParticipantRoleParticipantDetailsToAdd = {
  Agent: "AGENT",
  Customer: "CUSTOMER",
  System: "SYSTEM",
  CustomBot: "CUSTOM_BOT",
  Supervisor: "SUPERVISOR",
} as const;
export type ParticipantRoleParticipantDetailsToAdd =
  | (typeof ParticipantRoleParticipantDetailsToAdd)[keyof typeof ParticipantRoleParticipantDetailsToAdd]
  | (string & {});

export const participantRoleParticipantDetailsToAddSchema: EnumSchema<ParticipantRoleParticipantDetailsToAdd> =
  s.enumOf<ParticipantRoleParticipantDetailsToAdd>(ParticipantRoleParticipantDetailsToAdd);
