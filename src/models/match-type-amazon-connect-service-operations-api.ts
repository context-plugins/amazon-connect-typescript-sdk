import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specify the type of matching to get similar profiles for. */
export const MatchTypeAmazonConnectServiceOperationsApi = {
  RuleBasedMatching: "RULE_BASED_MATCHING",
  MlBasedMatching: "ML_BASED_MATCHING",
} as const;
export type MatchTypeAmazonConnectServiceOperationsApi =
  | (typeof MatchTypeAmazonConnectServiceOperationsApi)[keyof typeof MatchTypeAmazonConnectServiceOperationsApi]
  | (string & {});

export const matchTypeAmazonConnectServiceOperationsApiSchema: EnumSchema<MatchTypeAmazonConnectServiceOperationsApi> =
  s.enumOf<MatchTypeAmazonConnectServiceOperationsApi>(MatchTypeAmazonConnectServiceOperationsApi);
