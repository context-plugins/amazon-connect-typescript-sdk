import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The analytics mode of the contact analysis. */
export const AnalyticsMode = {
  PostContact: "PostContact",
  RealTime: "RealTime",
  ContactLens: "ContactLens",
  AutomatedInteraction: "AutomatedInteraction",
} as const;
export type AnalyticsMode = (typeof AnalyticsMode)[keyof typeof AnalyticsMode] | (string & {});

export const analyticsModeSchema: EnumSchema<AnalyticsMode> = s.enumOf<AnalyticsMode>(AnalyticsMode);
