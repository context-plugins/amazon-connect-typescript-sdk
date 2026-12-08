import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  realTimeContactAnalysisCategoryDetailsSchema,
  type RealTimeContactAnalysisCategoryDetails,
} from "./real-time-contact-analysis-category-details.js";

export type RealTimeContactAnalysisSegmentCategories = {
  /** Map between the name of the matched rule and RealTimeContactAnalysisCategoryDetails. */
  matchedDetails: Record<string, RealTimeContactAnalysisCategoryDetails>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const realTimeContactAnalysisSegmentCategoriesSchema: Schema<RealTimeContactAnalysisSegmentCategories> =
  s.object<RealTimeContactAnalysisSegmentCategories>(
    {
      matchedDetails: s.record(
        s.string(),
        s.lazy(() => realTimeContactAnalysisCategoryDetailsSchema),
      ),
      _keysMap: {
        matchedDetails: "MatchedDetails",
      },
    },
    { additionalProperties: s.json() },
  );
