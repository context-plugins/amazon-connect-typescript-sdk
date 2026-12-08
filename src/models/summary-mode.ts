import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SummaryMode = {
  PostContact: "PostContact",
  AutomatedInteraction: "AutomatedInteraction",
  ContactChain: "ContactChain",
} as const;
export type SummaryMode = (typeof SummaryMode)[keyof typeof SummaryMode] | (string & {});

export const summaryModeSchema: EnumSchema<SummaryMode> = s.enumOf<SummaryMode>(SummaryMode);
