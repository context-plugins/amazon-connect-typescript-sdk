import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  participantConnectConnectionCredentialsSchema,
  type ParticipantConnectConnectionCredentials,
} from "./participant-connect-connection-credentials.js";
import {
  participantConnectWebsocketSchema,
  type ParticipantConnectWebsocket,
} from "./participant-connect-websocket.js";
import { webRtcConnectionSchema, type WebRtcConnection } from "./web-rtc-connection.js";

export type CreateParticipantConnectionResponse = {
  websocket?: ParticipantConnectWebsocket;
  connectionCredentials?: ParticipantConnectConnectionCredentials;
  webRtcConnection?: WebRtcConnection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createParticipantConnectionResponseSchema: Schema<CreateParticipantConnectionResponse> =
  s.object<CreateParticipantConnectionResponse>(
    {
      websocket: s.optional(s.lazy(() => participantConnectWebsocketSchema)),
      connectionCredentials: s.optional(s.lazy(() => participantConnectConnectionCredentialsSchema)),
      webRtcConnection: s.optional(s.lazy(() => webRtcConnectionSchema)),
      _keysMap: {
        websocket: "Websocket",
        connectionCredentials: "ConnectionCredentials",
        webRtcConnection: "WebRTCConnection",
      },
    },
    { additionalProperties: s.json() },
  );
