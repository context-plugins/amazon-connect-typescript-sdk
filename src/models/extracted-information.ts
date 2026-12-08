import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  extractedInformationValueSchema,
  type ExtractedInformationValue,
} from "./extracted-information-value.js";
import {
  failureCodeExtractedInformationSchema,
  type FailureCodeExtractedInformation,
} from "./failure-code-extracted-information.js";

export type ExtractedInformation = {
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
  extractedValues?: ExtractedInformationValue[];
  /**
   * If the information failed to be extracted, one of the following failure codes occurs:
   * QUOTA_EXCEEDED: The number of concurrent analytics jobs reached your service quota.
   * INSUFFICIENT_CONVERSATION_CONTENT: Information extraction requires a conversation with at least
   * one turn from each participant. FAILED_SAFETY_GUIDELINES: The extracted information cannot be
   * provided because it failed to meet system safety guidelines. INTERNAL_ERROR: Internal system
   * error. MAX_PACKAGE_FEATURE_ONLY: Information extraction is only available in Amazon Connect
   * Customer instances.
   */
  failureCode?: FailureCodeExtractedInformation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extractedInformationSchema: Schema<ExtractedInformation> = s.object<ExtractedInformation>(
  {
    extractionDefinitionId: s.string(),
    extractionDefinitionName: s.string(),
    extractionDefinitionDisplayLabel: s.optional(s.string()),
    extractedValues: s.optional(s.array(s.lazy(() => extractedInformationValueSchema))),
    failureCode: s.optional(s.lazy(() => failureCodeExtractedInformationSchema)),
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
