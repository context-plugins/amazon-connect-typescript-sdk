import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Role of a contact participant in the evaluation. */
export const ContactParticipantRoleAmazonConnectServiceOperationsApi = {
  Agent: "AGENT",
  System: "SYSTEM",
  CustomBot: "CUSTOM_BOT",
  Customer: "CUSTOMER",
} as const;
export type ContactParticipantRoleAmazonConnectServiceOperationsApi =
  | (typeof ContactParticipantRoleAmazonConnectServiceOperationsApi)[keyof typeof ContactParticipantRoleAmazonConnectServiceOperationsApi]
  | (string & {});

export const contactParticipantRoleAmazonConnectServiceOperationsApiSchema: EnumSchema<ContactParticipantRoleAmazonConnectServiceOperationsApi> =
  s.enumOf<ContactParticipantRoleAmazonConnectServiceOperationsApi>(
    ContactParticipantRoleAmazonConnectServiceOperationsApi,
  );
