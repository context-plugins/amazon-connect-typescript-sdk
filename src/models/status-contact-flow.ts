import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the flow. */
export const StatusContactFlow = {
  Published: "PUBLISHED",
  Saved: "SAVED",
} as const;
export type StatusContactFlow = (typeof StatusContactFlow)[keyof typeof StatusContactFlow] | (string & {});

export const statusContactFlowSchema: EnumSchema<StatusContactFlow> =
  s.enumOf<StatusContactFlow>(StatusContactFlow);
