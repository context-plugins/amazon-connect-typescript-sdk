import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisTypeSchema, type AnalysisType } from "./analysis-type.js";
import { evaluationAnswerDataSchema, type EvaluationAnswerData } from "./evaluation-answer-data.js";
import {
  evaluationQuestionAnswerAnalysisDetailsSchema,
  type EvaluationQuestionAnswerAnalysisDetails,
} from "./evaluation-question-answer-analysis-details.js";
import {
  evaluationQuestionInputDetailsSchema,
  type EvaluationQuestionInputDetails,
} from "./evaluation-question-input-details.js";
import {
  statusAmazonConnectServiceContactEvaluationsApiSchema,
  type StatusAmazonConnectServiceContactEvaluationsApi,
} from "./status-amazon-connect-service-contact-evaluations-api.js";

export type EvaluationSuggestedAnswer = {
  /** Exactly one member is set. */
  value?: EvaluationAnswerData;
  /** The status of the suggested answer. D */
  status: StatusAmazonConnectServiceContactEvaluationsApi;
  input?: EvaluationQuestionInputDetails;
  /** Type of analysis used to provide suggested answer. */
  analysisType: AnalysisType;
  /** Exactly one member is set. */
  analysisDetails?: EvaluationQuestionAnswerAnalysisDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationSuggestedAnswerSchema: Schema<EvaluationSuggestedAnswer> =
  s.object<EvaluationSuggestedAnswer>(
    {
      value: s.optional(s.lazy(() => evaluationAnswerDataSchema)),
      status: statusAmazonConnectServiceContactEvaluationsApiSchema,
      input: s.optional(s.lazy(() => evaluationQuestionInputDetailsSchema)),
      analysisType: analysisTypeSchema,
      analysisDetails: s.optional(s.lazy(() => evaluationQuestionAnswerAnalysisDetailsSchema)),
      _keysMap: {
        value: "Value",
        status: "Status",
        input: "Input",
        analysisType: "AnalysisType",
        analysisDetails: "AnalysisDetails",
      },
    },
    { additionalProperties: s.json() },
  );
