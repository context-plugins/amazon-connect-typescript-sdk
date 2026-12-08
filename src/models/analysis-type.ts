import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of analysis used to provide suggested answer. */
export const AnalysisType = {
  ContactLensData: "CONTACT_LENS_DATA",
  GenAi: "GEN_AI",
} as const;
export type AnalysisType = (typeof AnalysisType)[keyof typeof AnalysisType] | (string & {});

export const analysisTypeSchema: EnumSchema<AnalysisType> = s.enumOf<AnalysisType>(AnalysisType);
