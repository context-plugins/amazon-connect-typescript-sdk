import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  participantTokenCredentialsSchema,
  type ParticipantTokenCredentials,
} from "./participant-token-credentials.js";

export type CreateParticipantResponse = {
  participantCredentials?: ParticipantTokenCredentials;
  /**
   * The identifier for a chat participant. The participantId for a chat participant is the same
   * throughout the chat lifecycle.
   */
  participantId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createParticipantResponseSchema: Schema<CreateParticipantResponse> =
  s.object<CreateParticipantResponse>(
    {
      participantCredentials: s.optional(s.lazy(() => participantTokenCredentialsSchema)),
      participantId: s.optional(s.string()),
      _keysMap: {
        participantCredentials: "ParticipantCredentials",
        participantId: "ParticipantId",
      },
    },
    { additionalProperties: s.json() },
  );
