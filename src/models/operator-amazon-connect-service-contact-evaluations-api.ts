import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operator to be used to be applied to operands if more than one provided. */
export const OperatorAmazonConnectServiceContactEvaluationsApi = {
  Or: "OR",
  And: "AND",
} as const;
export type OperatorAmazonConnectServiceContactEvaluationsApi =
  | (typeof OperatorAmazonConnectServiceContactEvaluationsApi)[keyof typeof OperatorAmazonConnectServiceContactEvaluationsApi]
  | (string & {});

export const operatorAmazonConnectServiceContactEvaluationsApiSchema: EnumSchema<OperatorAmazonConnectServiceContactEvaluationsApi> =
  s.enumOf<OperatorAmazonConnectServiceContactEvaluationsApi>(
    OperatorAmazonConnectServiceContactEvaluationsApi,
  );
