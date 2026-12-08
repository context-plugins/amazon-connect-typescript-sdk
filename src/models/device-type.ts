import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The device type to use when sending the message. */
export const DeviceType = {
  Gcm: "GCM",
  Apns: "APNS",
  ApnsSandbox: "APNS_SANDBOX",
} as const;
export type DeviceType = (typeof DeviceType)[keyof typeof DeviceType] | (string & {});

export const deviceTypeSchema: EnumSchema<DeviceType> = s.enumOf<DeviceType>(DeviceType);
