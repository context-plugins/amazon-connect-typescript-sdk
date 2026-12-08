import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the flow. */
export const ContactFlowStatus = {
  Published: "PUBLISHED",
  Saved: "SAVED",
} as const;
export type ContactFlowStatus = (typeof ContactFlowStatus)[keyof typeof ContactFlowStatus] | (string & {});

export const contactFlowStatusSchema: EnumSchema<ContactFlowStatus> =
  s.enumOf<ContactFlowStatus>(ContactFlowStatus);
