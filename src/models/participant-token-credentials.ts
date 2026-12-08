import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParticipantTokenCredentials = {
  /**
   * The token used by the chat participant to call CreateParticipantConnection. The participant
   * token is valid for the lifetime of a chat participant.
   */
  participantToken?: string;
  /**
   * The expiration of the token. It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For
   * example, 2019-11-08T02:41:28.172Z.
   */
  expiry?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantTokenCredentialsSchema: Schema<ParticipantTokenCredentials> =
  s.object<ParticipantTokenCredentials>(
    {
      participantToken: s.optional(s.string()),
      expiry: s.optional(s.string()),
      _keysMap: {
        participantToken: "ParticipantToken",
        expiry: "Expiry",
      },
    },
    { additionalProperties: s.json() },
  );
