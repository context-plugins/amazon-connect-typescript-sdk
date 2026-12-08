import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusEvaluationFormAiVersionLifecycleSchema,
  type StatusEvaluationFormAiVersionLifecycle,
} from "./status-evaluation-form-ai-version-lifecycle.js";

export type EvaluationFormAiVersionLifecycle = {
  /**
   * The status of the AI version. Valid values: Latest - The most recent AI version. Preview - An
   * AI version available for preview. Active - An AI version that is currently available.
   * Deprecated - An AI version that is no longer recommended for use. Removed - An AI version that
   * is no longer available.
   */
  status: StatusEvaluationFormAiVersionLifecycle;
  /** The timestamp for when this AI version became available. */
  startOfLifeTime: Date;
  /** The timestamp when this AI version reaches or reached end of life. */
  endOfLifeTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormAiVersionLifecycleSchema: Schema<EvaluationFormAiVersionLifecycle> =
  s.object<EvaluationFormAiVersionLifecycle>(
    {
      status: statusEvaluationFormAiVersionLifecycleSchema,
      startOfLifeTime: s.dateTime(),
      endOfLifeTime: s.optional(s.dateTime()),
      _keysMap: {
        status: "Status",
        startOfLifeTime: "StartOfLifeTime",
        endOfLifeTime: "EndOfLifeTime",
      },
    },
    { additionalProperties: s.json() },
  );
