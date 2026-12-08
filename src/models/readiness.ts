import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Readiness = {
  /** Approximately how far the Calculated Attribute creation is from completion. */
  progressPercentage?: number;
  /** Any customer messaging. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const readinessSchema: Schema<Readiness> = s.object<Readiness>(
  {
    progressPercentage: s.optional(s.int()),
    message: s.optional(s.string()),
    _keysMap: {
      progressPercentage: "ProgressPercentage",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
