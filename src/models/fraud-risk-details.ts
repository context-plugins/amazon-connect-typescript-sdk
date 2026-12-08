import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { knownFraudsterRiskSchema, type KnownFraudsterRisk } from "./known-fraudster-risk.js";
import { voiceSpoofingRiskSchema, type VoiceSpoofingRisk } from "./voice-spoofing-risk.js";

export type FraudRiskDetails = {
  knownFraudsterRisk: KnownFraudsterRisk;
  voiceSpoofingRisk: VoiceSpoofingRisk;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fraudRiskDetailsSchema: Schema<FraudRiskDetails> = s.object<FraudRiskDetails>(
  {
    knownFraudsterRisk: knownFraudsterRiskSchema,
    voiceSpoofingRisk: voiceSpoofingRiskSchema,
    _keysMap: {
      knownFraudsterRisk: "KnownFraudsterRisk",
      voiceSpoofingRisk: "VoiceSpoofingRisk",
    },
  },
  { additionalProperties: s.json() },
);
