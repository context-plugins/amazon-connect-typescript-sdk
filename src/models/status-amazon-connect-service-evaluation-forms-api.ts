import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the evaluation form. */
export const StatusAmazonConnectServiceEvaluationFormsApi = {
  Draft: "DRAFT",
  Active: "ACTIVE",
} as const;
export type StatusAmazonConnectServiceEvaluationFormsApi =
  | (typeof StatusAmazonConnectServiceEvaluationFormsApi)[keyof typeof StatusAmazonConnectServiceEvaluationFormsApi]
  | (string & {});

export const statusAmazonConnectServiceEvaluationFormsApiSchema: EnumSchema<StatusAmazonConnectServiceEvaluationFormsApi> =
  s.enumOf<StatusAmazonConnectServiceEvaluationFormsApi>(StatusAmazonConnectServiceEvaluationFormsApi);
