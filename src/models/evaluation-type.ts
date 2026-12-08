import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of the evaluation. */
export const EvaluationType = {
  Standard: "STANDARD",
  Calibration: "CALIBRATION",
} as const;
export type EvaluationType = (typeof EvaluationType)[keyof typeof EvaluationType] | (string & {});

export const evaluationTypeSchema: EnumSchema<EvaluationType> = s.enumOf<EvaluationType>(EvaluationType);
