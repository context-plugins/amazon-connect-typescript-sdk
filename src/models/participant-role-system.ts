import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The role of the participant. For example, is it a customer, agent, or system. */
export const ParticipantRoleSystem = {
  Agent: "AGENT",
  Customer: "CUSTOMER",
  System: "SYSTEM",
  CustomBot: "CUSTOM_BOT",
  Supervisor: "SUPERVISOR",
} as const;
export type ParticipantRoleSystem =
  | (typeof ParticipantRoleSystem)[keyof typeof ParticipantRoleSystem]
  | (string & {});

export const participantRoleSystemSchema: EnumSchema<ParticipantRoleSystem> =
  s.enumOf<ParticipantRoleSystem>(ParticipantRoleSystem);
