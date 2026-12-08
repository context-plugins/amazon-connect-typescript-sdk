import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Information about the conversation participant, whether they are an agent or contact. The
 * participant types are as follows: All Manager Agent Customer Thirdparty Supervisor
 */
export const ParticipantTypeRecordingInfo = {
  All: "ALL",
  Manager: "MANAGER",
  Agent: "AGENT",
  Customer: "CUSTOMER",
  Thirdparty: "THIRDPARTY",
} as const;
export type ParticipantTypeRecordingInfo =
  | (typeof ParticipantTypeRecordingInfo)[keyof typeof ParticipantTypeRecordingInfo]
  | (string & {});

export const participantTypeRecordingInfoSchema: EnumSchema<ParticipantTypeRecordingInfo> =
  s.enumOf<ParticipantTypeRecordingInfo>(ParticipantTypeRecordingInfo);
