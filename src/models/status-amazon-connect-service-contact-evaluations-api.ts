import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the suggested answer. D */
export const StatusAmazonConnectServiceContactEvaluationsApi = {
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
} as const;
export type StatusAmazonConnectServiceContactEvaluationsApi =
  | (typeof StatusAmazonConnectServiceContactEvaluationsApi)[keyof typeof StatusAmazonConnectServiceContactEvaluationsApi]
  | (string & {});

export const statusAmazonConnectServiceContactEvaluationsApiSchema: EnumSchema<StatusAmazonConnectServiceContactEvaluationsApi> =
  s.enumOf<StatusAmazonConnectServiceContactEvaluationsApi>(StatusAmazonConnectServiceContactEvaluationsApi);
