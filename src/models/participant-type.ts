import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Information about the conversation participant. Following are the participant types: [Agent,
 * Customer, Supervisor].
 */
export const ParticipantType = {
  All: "ALL",
  Manager: "MANAGER",
  Agent: "AGENT",
  Customer: "CUSTOMER",
  Thirdparty: "THIRDPARTY",
} as const;
export type ParticipantType = (typeof ParticipantType)[keyof typeof ParticipantType] | (string & {});

export const participantTypeSchema: EnumSchema<ParticipantType> = s.enumOf<ParticipantType>(ParticipantType);
