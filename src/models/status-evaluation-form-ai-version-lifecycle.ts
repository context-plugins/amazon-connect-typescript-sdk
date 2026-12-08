import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the AI version. Valid values: Latest - The most recent AI version. Preview - An AI
 * version available for preview. Active - An AI version that is currently available. Deprecated -
 * An AI version that is no longer recommended for use. Removed - An AI version that is no longer
 * available.
 */
export const StatusEvaluationFormAiVersionLifecycle = {
  Latest: "LATEST",
  Preview: "PREVIEW",
  Active: "ACTIVE",
  Deprecated: "DEPRECATED",
} as const;
export type StatusEvaluationFormAiVersionLifecycle =
  | (typeof StatusEvaluationFormAiVersionLifecycle)[keyof typeof StatusEvaluationFormAiVersionLifecycle]
  | (string & {});

export const statusEvaluationFormAiVersionLifecycleSchema: EnumSchema<StatusEvaluationFormAiVersionLifecycle> =
  s.enumOf<StatusEvaluationFormAiVersionLifecycle>(StatusEvaluationFormAiVersionLifecycle);
