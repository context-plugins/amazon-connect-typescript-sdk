import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ConnectionType = {
  Websocket: "WEBSOCKET",
  ConnectionCredentials: "CONNECTION_CREDENTIALS",
  AuthenticationSession: "AUTHENTICATION_SESSION",
  WebrtcConnection: "WEBRTC_CONNECTION",
} as const;
export type ConnectionType = (typeof ConnectionType)[keyof typeof ConnectionType] | (string & {});

export const connectionTypeSchema: EnumSchema<ConnectionType> = s.enumOf<ConnectionType>(ConnectionType);
