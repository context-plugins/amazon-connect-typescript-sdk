import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  realTimeContactAnalysisPointOfInterestSchema,
  type RealTimeContactAnalysisPointOfInterest,
} from "./real-time-contact-analysis-point-of-interest.js";

export type RealTimeContactAnalysisCategoryDetails = {
  /** The unique identifier of the rule that created the matched category. */
  ruleId?: string;
  /** List of PointOfInterest - objects describing a single match of a rule. */
  pointsOfInterest: RealTimeContactAnalysisPointOfInterest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const realTimeContactAnalysisCategoryDetailsSchema: Schema<RealTimeContactAnalysisCategoryDetails> =
  s.object<RealTimeContactAnalysisCategoryDetails>(
    {
      ruleId: s.optional(s.string()),
      pointsOfInterest: s.array(s.lazy(() => realTimeContactAnalysisPointOfInterestSchema)),
      _keysMap: {
        ruleId: "RuleId",
        pointsOfInterest: "PointsOfInterest",
      },
    },
    { additionalProperties: s.json() },
  );
