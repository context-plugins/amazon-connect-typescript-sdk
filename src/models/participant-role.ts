import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The role of the participant in the chat conversation. */
export const ParticipantRole = {
  Customer: "CUSTOMER",
  Agent: "AGENT",
} as const;
export type ParticipantRole = (typeof ParticipantRole)[keyof typeof ParticipantRole] | (string & {});

export const participantRoleSchema: EnumSchema<ParticipantRole> = s.enumOf<ParticipantRole>(ParticipantRole);
