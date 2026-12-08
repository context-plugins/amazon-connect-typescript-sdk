import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the flow module. */
export const StatusContactFlowModule = {
  Published: "PUBLISHED",
  Saved: "SAVED",
} as const;
export type StatusContactFlowModule =
  | (typeof StatusContactFlowModule)[keyof typeof StatusContactFlowModule]
  | (string & {});

export const statusContactFlowModuleSchema: EnumSchema<StatusContactFlowModule> =
  s.enumOf<StatusContactFlowModule>(StatusContactFlowModule);
