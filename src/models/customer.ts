import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceInfoSchema, type DeviceInfo } from "./device-info.js";
import { participantCapabilitiesSchema, type ParticipantCapabilities } from "./participant-capabilities.js";

export type Customer = {
  deviceInfo?: DeviceInfo;
  capabilities?: ParticipantCapabilities;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customerSchema: Schema<Customer> = s.object<Customer>(
  {
    deviceInfo: s.optional(s.lazy(() => deviceInfoSchema)),
    capabilities: s.optional(s.lazy(() => participantCapabilitiesSchema)),
    _keysMap: {
      deviceInfo: "DeviceInfo",
      capabilities: "Capabilities",
    },
  },
  { additionalProperties: s.json() },
);
