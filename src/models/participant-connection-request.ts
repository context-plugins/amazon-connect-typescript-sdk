import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeParticipantConnectionRequestSchema,
  type TypeParticipantConnectionRequest,
} from "./type-participant-connection-request.js";

export type ParticipantConnectionRequest = {
  /**
   * Type of connection information required. If you need CONNECTION_CREDENTIALS along with marking
   * participant as connected, pass CONNECTION_CREDENTIALS in Type.
   */
  type?: TypeParticipantConnectionRequest[];
  /**
   * Amazon Connect Participant is used to mark the participant as connected for customer
   * participant in message streaming, as well as for agent or manager participant in non-streaming
   * chats.
   */
  connectParticipant?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantConnectionRequestSchema: Schema<ParticipantConnectionRequest> =
  s.object<ParticipantConnectionRequest>(
    {
      type: s.optional(s.array(s.lazy(() => typeParticipantConnectionRequestSchema))),
      connectParticipant: s.optional(s.boolean()),
      _keysMap: {
        type: "Type",
        connectParticipant: "ConnectParticipant",
      },
    },
    { additionalProperties: s.json() },
  );
