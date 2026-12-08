import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureCodeSchema, type FailureCode } from "./failure-code.js";
import {
  statusPostContactSummarySchema,
  type StatusPostContactSummary,
} from "./status-post-contact-summary.js";

export type PostContactSummary = {
  /** The content of the summary. */
  content?: string;
  /** Whether the summary was successfully COMPLETED or FAILED to be generated. */
  status: StatusPostContactSummary;
  /**
   * If the summary failed to be generated, one of the following failure codes occurs:
   * QUOTA_EXCEEDED: The number of concurrent analytics jobs reached your service quota.
   * INSUFFICIENT_CONVERSATION_CONTENT: The conversation needs to have at least one turn from both
   * the participants in order to generate the summary. FAILED_SAFETY_GUIDELINES: The generated
   * summary cannot be provided because it failed to meet system safety guidelines.
   * INVALID_ANALYSIS_CONFIGURATION: This code occurs when, for example, you're using a language
   * that isn't supported by generative AI-powered post-contact summaries. INTERNAL
   */
  failureCode?: FailureCode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postContactSummarySchema: Schema<PostContactSummary> = s.object<PostContactSummary>(
  {
    content: s.optional(s.string()),
    status: statusPostContactSummarySchema,
    failureCode: s.optional(s.lazy(() => failureCodeSchema)),
    _keysMap: {
      content: "Content",
      status: "Status",
      failureCode: "FailureCode",
    },
  },
  { additionalProperties: s.json() },
);
