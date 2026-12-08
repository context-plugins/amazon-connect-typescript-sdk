import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the instance. */
export const InstanceStatus = {
  CreationInProgress: "CREATION_IN_PROGRESS",
  Active: "ACTIVE",
  CreationFailed: "CREATION_FAILED",
} as const;
export type InstanceStatus = (typeof InstanceStatus)[keyof typeof InstanceStatus] | (string & {});

export const instanceStatusSchema: EnumSchema<InstanceStatus> = s.enumOf<InstanceStatus>(InstanceStatus);
