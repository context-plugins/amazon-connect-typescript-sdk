import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failureCodeRealTimeContactAnalysisSegmentExtractedInformationSchema,
  type FailureCodeRealTimeContactAnalysisSegmentExtractedInformation,
} from "./failure-code-real-time-contact-analysis-segment-extracted-information.js";
import {
  realTimeContactAnalysisExtractedInformationValueSchema,
  type RealTimeContactAnalysisExtractedInformationValue,
} from "./real-time-contact-analysis-extracted-information-value.js";

export type RealTimeContactAnalysisSegmentExtractedInformation = {
  /** The identifier of the extraction definition that produced this result. */
  extractionDefinitionId: string;
  /** The name of the extraction definition that produced this result. */
  extractionDefinitionName: string;
  /** The display label of the extraction definition that produced this result. */
  extractionDefinitionDisplayLabel?: string;
  /**
   * The list of values extracted from the conversation for this extraction definition. This field
   * is empty when a FailureCode is present.
   */
  extractedValues?: RealTimeContactAnalysisExtractedInformationValue[];
  /**
   * If the information failed to be extracted, one of the following failure codes occurs:
   * QUOTA_EXCEEDED: The number of concurrent analytics jobs reached your service quota.
   * INSUFFICIENT_CONVERSATION_CONTENT: Information extraction requires a conversation with at least
   * one turn from each participant. FAILED_SAFETY_GUIDELINES: The extracted information cannot be
   * provided because it failed to meet system safety guidelines. INTERNAL_ERROR: Internal system
   * error. MAX_PACKAGE_FEATURE_ONLY: Information extraction is only available in Amazon Connect
   * Customer instances.
   */
  failureCode?: FailureCodeRealTimeContactAnalysisSegmentExtractedInformation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const realTimeContactAnalysisSegmentExtractedInformationSchema: Schema<RealTimeContactAnalysisSegmentExtractedInformation> =
  s.object<RealTimeContactAnalysisSegmentExtractedInformation>(
    {
      extractionDefinitionId: s.string(),
      extractionDefinitionName: s.string(),
      extractionDefinitionDisplayLabel: s.optional(s.string()),
      extractedValues: s.optional(
        s.array(s.lazy(() => realTimeContactAnalysisExtractedInformationValueSchema)),
      ),
      failureCode: s.optional(
        s.lazy(() => failureCodeRealTimeContactAnalysisSegmentExtractedInformationSchema),
      ),
      _keysMap: {
        extractionDefinitionId: "ExtractionDefinitionId",
        extractionDefinitionName: "ExtractionDefinitionName",
        extractionDefinitionDisplayLabel: "ExtractionDefinitionDisplayLabel",
        extractedValues: "ExtractedValues",
        failureCode: "FailureCode",
      },
    },
    { additionalProperties: s.json() },
  );
