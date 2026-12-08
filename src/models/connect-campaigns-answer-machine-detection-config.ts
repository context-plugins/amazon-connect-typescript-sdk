import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectCampaignsAnswerMachineDetectionConfig = {
  /** Enable or disable answering machine detection */
  enableAnswerMachineDetection: boolean;
  /** Enable or disable await answer machine prompt */
  awaitAnswerMachinePrompt?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectCampaignsAnswerMachineDetectionConfigSchema: Schema<ConnectCampaignsAnswerMachineDetectionConfig> =
  s.object<ConnectCampaignsAnswerMachineDetectionConfig>(
    {
      enableAnswerMachineDetection: s.boolean(),
      awaitAnswerMachinePrompt: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
