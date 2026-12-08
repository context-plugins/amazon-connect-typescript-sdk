import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The performance category for the evaluation score. */
export const PerformanceCategoryAmazonConnectServiceOperationsApi = {
  NeedsImprovement: "NEEDS_IMPROVEMENT",
  ExceedsExpectations: "EXCEEDS_EXPECTATIONS",
} as const;
export type PerformanceCategoryAmazonConnectServiceOperationsApi =
  | (typeof PerformanceCategoryAmazonConnectServiceOperationsApi)[keyof typeof PerformanceCategoryAmazonConnectServiceOperationsApi]
  | (string & {});

export const performanceCategoryAmazonConnectServiceOperationsApiSchema: EnumSchema<PerformanceCategoryAmazonConnectServiceOperationsApi> =
  s.enumOf<PerformanceCategoryAmazonConnectServiceOperationsApi>(
    PerformanceCategoryAmazonConnectServiceOperationsApi,
  );
