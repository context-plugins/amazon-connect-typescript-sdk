import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AbandonmentRatePacingConfig = {
  targetRate: number;
  /** Event from which connectionThresholdSeconds is measured. */
  connectionStartPoint: string;
  /** Seconds after connectionStartPoint before a contact counts as abandoned. */
  connectionThresholdSeconds: number;
  /** Rolling window over which abandonmentRate is computed. */
  evaluationWindow: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const abandonmentRatePacingConfigSchema: Schema<AbandonmentRatePacingConfig> =
  s.object<AbandonmentRatePacingConfig>(
    {
      targetRate: s.float64(),
      connectionStartPoint: s.string(),
      connectionThresholdSeconds: s.int(),
      evaluationWindow: s.string(),
    },
    { additionalProperties: s.json() },
  );
