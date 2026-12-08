import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VoiceSpoofingRisk = {
  /** The score indicating the likelihood of speaker’s voice being spoofed. */
  riskScore: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const voiceSpoofingRiskSchema: Schema<VoiceSpoofingRisk> = s.object<VoiceSpoofingRisk>(
  {
    riskScore: s.int(),
    _keysMap: {
      riskScore: "RiskScore",
    },
  },
  { additionalProperties: s.json() },
);
