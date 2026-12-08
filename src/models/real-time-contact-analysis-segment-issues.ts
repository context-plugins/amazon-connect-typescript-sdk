import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  realTimeContactAnalysisIssueDetectedSchema,
  type RealTimeContactAnalysisIssueDetected,
} from "./real-time-contact-analysis-issue-detected.js";

export type RealTimeContactAnalysisSegmentIssues = {
  /** List of the issues detected. */
  issuesDetected: RealTimeContactAnalysisIssueDetected[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const realTimeContactAnalysisSegmentIssuesSchema: Schema<RealTimeContactAnalysisSegmentIssues> =
  s.object<RealTimeContactAnalysisSegmentIssues>(
    {
      issuesDetected: s.array(s.lazy(() => realTimeContactAnalysisIssueDetectedSchema)),
      _keysMap: {
        issuesDetected: "IssuesDetected",
      },
    },
    { additionalProperties: s.json() },
  );
