import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeviceInfo = {
  /** Name of the platform that the participant used for the call. */
  platformName?: string;
  /** Version of the platform that the participant used for the call. */
  platformVersion?: string;
  /** Operating system that the participant used for the call. */
  operatingSystem?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceInfoSchema: Schema<DeviceInfo> = s.object<DeviceInfo>(
  {
    platformName: s.optional(s.string()),
    platformVersion: s.optional(s.string()),
    operatingSystem: s.optional(s.string()),
    _keysMap: {
      platformName: "PlatformName",
      platformVersion: "PlatformVersion",
      operatingSystem: "OperatingSystem",
    },
  },
  { additionalProperties: s.json() },
);
