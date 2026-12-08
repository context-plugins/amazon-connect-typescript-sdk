import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The role of the sender. For example, is it a customer, agent, or system. */
export const ParticipantRoleAmazonConnectServiceParticipantApi = {
  Agent: "AGENT",
  Customer: "CUSTOMER",
  System: "SYSTEM",
  CustomBot: "CUSTOM_BOT",
  Supervisor: "SUPERVISOR",
} as const;
export type ParticipantRoleAmazonConnectServiceParticipantApi =
  | (typeof ParticipantRoleAmazonConnectServiceParticipantApi)[keyof typeof ParticipantRoleAmazonConnectServiceParticipantApi]
  | (string & {});

export const participantRoleAmazonConnectServiceParticipantApiSchema: EnumSchema<ParticipantRoleAmazonConnectServiceParticipantApi> =
  s.enumOf<ParticipantRoleAmazonConnectServiceParticipantApi>(
    ParticipantRoleAmazonConnectServiceParticipantApi,
  );
