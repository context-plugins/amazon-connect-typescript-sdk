import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnswerMachineDetectionConfig = {
  /**
   * The flag to indicate if answer machine detection analysis needs to be performed for a voice
   * call. If set to true, TrafficType must be set as CAMPAIGN.
   */
  enableAnswerMachineDetection?: boolean;
  /** Wait for the answering machine prompt. */
  awaitAnswerMachinePrompt?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const answerMachineDetectionConfigSchema: Schema<AnswerMachineDetectionConfig> =
  s.object<AnswerMachineDetectionConfig>(
    {
      enableAnswerMachineDetection: s.optional(s.boolean()),
      awaitAnswerMachinePrompt: s.optional(s.boolean()),
      _keysMap: {
        enableAnswerMachineDetection: "EnableAnswerMachineDetection",
        awaitAnswerMachinePrompt: "AwaitAnswerMachinePrompt",
      },
    },
    { additionalProperties: s.json() },
  );
