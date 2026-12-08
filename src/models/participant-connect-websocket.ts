import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParticipantConnectWebsocket = {
  /** The URL of the websocket. */
  url?: string;
  /**
   * The URL expiration timestamp in ISO date format. It's specified in ISO 8601 format:
   * yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.
   */
  connectionExpiry?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantConnectWebsocketSchema: Schema<ParticipantConnectWebsocket> =
  s.object<ParticipantConnectWebsocket>(
    {
      url: s.optional(s.string()),
      connectionExpiry: s.optional(s.string()),
      _keysMap: {
        url: "Url",
        connectionExpiry: "ConnectionExpiry",
      },
    },
    { additionalProperties: s.json() },
  );
