import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeParticipantConnectionRequest = {
  Websocket: "WEBSOCKET",
  ConnectionCredentials: "CONNECTION_CREDENTIALS",
  WebrtcConnection: "WEBRTC_CONNECTION",
} as const;
export type TypeParticipantConnectionRequest =
  | (typeof TypeParticipantConnectionRequest)[keyof typeof TypeParticipantConnectionRequest]
  | (string & {});

export const typeParticipantConnectionRequestSchema: EnumSchema<TypeParticipantConnectionRequest> =
  s.enumOf<TypeParticipantConnectionRequest>(TypeParticipantConnectionRequest);
