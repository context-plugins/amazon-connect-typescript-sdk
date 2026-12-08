import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KnownFraudsterRisk = {
  /** The score indicating the likelihood the speaker is a known fraudster. */
  riskScore: number;
  /**
   * The identifier of the fraudster that is the closest match to the speaker. If there are no
   * fraudsters registered in a given domain, or if there are no fraudsters with a non-zero
   * RiskScore, this value is null.
   */
  generatedFraudsterId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knownFraudsterRiskSchema: Schema<KnownFraudsterRisk> = s.object<KnownFraudsterRisk>(
  {
    riskScore: s.int(),
    generatedFraudsterId: s.optional(s.string()),
    _keysMap: {
      riskScore: "RiskScore",
      generatedFraudsterId: "GeneratedFraudsterId",
    },
  },
  { additionalProperties: s.json() },
);
