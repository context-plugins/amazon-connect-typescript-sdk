import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of use case to associate to the integration association. Each integration association
 * can have only one of each use case type.
 */
export const UseCaseType = {
  RulesEvaluation: "RULES_EVALUATION",
  ConnectCampaigns: "CONNECT_CAMPAIGNS",
} as const;
export type UseCaseType = (typeof UseCaseType)[keyof typeof UseCaseType] | (string & {});

export const useCaseTypeSchema: EnumSchema<UseCaseType> = s.enumOf<UseCaseType>(UseCaseType);
