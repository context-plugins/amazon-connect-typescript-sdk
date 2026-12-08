import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The role of the participant in the chat conversation. Only CUSTOMER is currently supported. Any
 * other values other than CUSTOMER will result in an exception (4xx error).
 */
export const ParticipantRoleAmazonConnectServiceOperationsApi = {
  Agent: "AGENT",
  Customer: "CUSTOMER",
  System: "SYSTEM",
  CustomBot: "CUSTOM_BOT",
  Supervisor: "SUPERVISOR",
} as const;
export type ParticipantRoleAmazonConnectServiceOperationsApi =
  | (typeof ParticipantRoleAmazonConnectServiceOperationsApi)[keyof typeof ParticipantRoleAmazonConnectServiceOperationsApi]
  | (string & {});

export const participantRoleAmazonConnectServiceOperationsApiSchema: EnumSchema<ParticipantRoleAmazonConnectServiceOperationsApi> =
  s.enumOf<ParticipantRoleAmazonConnectServiceOperationsApi>(
    ParticipantRoleAmazonConnectServiceOperationsApi,
  );
