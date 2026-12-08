import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Represents status of the Routing step. */
export const StatusStep = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Joined: "JOINED",
  Expired: "EXPIRED",
} as const;
export type StatusStep = (typeof StatusStep)[keyof typeof StatusStep] | (string & {});

export const statusStepSchema: EnumSchema<StatusStep> = s.enumOf<StatusStep>(StatusStep);
