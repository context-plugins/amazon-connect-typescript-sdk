import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  participantRoleAmazonConnectServiceOperationsApiSchema,
  type ParticipantRoleAmazonConnectServiceOperationsApi,
} from "./participant-role-amazon-connect-service-operations-api.js";

export type ContactConfiguration = {
  /** The identifier of the contact within the Amazon Connect instance. */
  contactId: string;
  /**
   * The role of the participant in the chat conversation. Only CUSTOMER is currently supported. Any
   * other values other than CUSTOMER will result in an exception (4xx error).
   */
  participantRole?: ParticipantRoleAmazonConnectServiceOperationsApi;
  /** Whether to include raw connect message in the push notification payload. Default is False. */
  includeRawMessage?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactConfigurationSchema: Schema<ContactConfiguration> = s.object<ContactConfiguration>(
  {
    contactId: s.string(),
    participantRole: s.optional(s.lazy(() => participantRoleAmazonConnectServiceOperationsApiSchema)),
    includeRawMessage: s.optional(s.boolean()),
    _keysMap: {
      contactId: "ContactId",
      participantRole: "ParticipantRole",
      includeRawMessage: "IncludeRawMessage",
    },
  },
  { additionalProperties: s.json() },
);
