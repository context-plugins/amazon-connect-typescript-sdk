import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { participantDetailsToAddSchema, type ParticipantDetailsToAdd } from "./participant-details-to-add.js";

export type ContactCreateParticipantRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /**
   * The identifier of the contact in this instance of Connect Customer. Supports contacts in the
   * CHAT channel and VOICE (WebRTC) channels. For WebRTC calls, this should be the initial contact
   * ID that was generated when the contact was first created (from the StartWebRTCContact API) in
   * the VOICE channel
   */
  contactId: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  participantDetails: ParticipantDetailsToAdd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactCreateParticipantRequestSchema: Schema<ContactCreateParticipantRequest> =
  s.object<ContactCreateParticipantRequest>(
    {
      instanceId: s.string(),
      contactId: s.string(),
      clientToken: s.optional(s.string()),
      participantDetails: participantDetailsToAddSchema,
      _keysMap: {
        instanceId: "InstanceId",
        contactId: "ContactId",
        clientToken: "ClientToken",
        participantDetails: "ParticipantDetails",
      },
    },
    { additionalProperties: s.json() },
  );
