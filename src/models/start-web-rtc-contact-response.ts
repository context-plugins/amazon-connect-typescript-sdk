import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionDataSchema, type ConnectionData } from "./connection-data.js";

export type StartWebRtcContactResponse = {
  connectionData?: ConnectionData;
  /** The identifier of the contact in this instance of Connect Customer. */
  contactId?: string;
  /**
   * The identifier for a contact participant. The ParticipantId for a contact participant is the
   * same throughout the contact lifecycle.
   */
  participantId?: string;
  /**
   * The token used by the contact participant to call the CreateParticipantConnection API. The
   * participant token is valid for the lifetime of a contact participant.
   */
  participantToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startWebRtcContactResponseSchema: Schema<StartWebRtcContactResponse> =
  s.object<StartWebRtcContactResponse>(
    {
      connectionData: s.optional(s.lazy(() => connectionDataSchema)),
      contactId: s.optional(s.string()),
      participantId: s.optional(s.string()),
      participantToken: s.optional(s.string()),
      _keysMap: {
        connectionData: "ConnectionData",
        contactId: "ContactId",
        participantId: "ParticipantId",
        participantToken: "ParticipantToken",
      },
    },
    { additionalProperties: s.json() },
  );
