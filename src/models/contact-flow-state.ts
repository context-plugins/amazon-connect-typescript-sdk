import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of flow. */
export const ContactFlowState = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
} as const;
export type ContactFlowState = (typeof ContactFlowState)[keyof typeof ContactFlowState] | (string & {});

export const contactFlowStateSchema: EnumSchema<ContactFlowState> =
  s.enumOf<ContactFlowState>(ContactFlowState);
