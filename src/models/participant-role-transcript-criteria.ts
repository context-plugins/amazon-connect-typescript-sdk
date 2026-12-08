import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The participant role in a transcript */
export const ParticipantRoleTranscriptCriteria = {
  Agent: "AGENT",
  Customer: "CUSTOMER",
  System: "SYSTEM",
  CustomBot: "CUSTOM_BOT",
  Supervisor: "SUPERVISOR",
} as const;
export type ParticipantRoleTranscriptCriteria =
  | (typeof ParticipantRoleTranscriptCriteria)[keyof typeof ParticipantRoleTranscriptCriteria]
  | (string & {});

export const participantRoleTranscriptCriteriaSchema: EnumSchema<ParticipantRoleTranscriptCriteria> =
  s.enumOf<ParticipantRoleTranscriptCriteria>(ParticipantRoleTranscriptCriteria);
