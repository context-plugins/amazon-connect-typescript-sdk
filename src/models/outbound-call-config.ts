import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectCampaignsAnswerMachineDetectionConfigSchema,
  type ConnectCampaignsAnswerMachineDetectionConfig,
} from "./connect-campaigns-answer-machine-detection-config.js";

export type OutboundCallConfig = {
  connectContactFlowId: string;
  connectSourcePhoneNumber?: string;
  connectQueueId?: string;
  answerMachineDetectionConfig?: ConnectCampaignsAnswerMachineDetectionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outboundCallConfigSchema: Schema<OutboundCallConfig> = s.object<OutboundCallConfig>(
  {
    connectContactFlowId: s.string(),
    connectSourcePhoneNumber: s.optional(s.string()),
    connectQueueId: s.optional(s.string()),
    answerMachineDetectionConfig: s.optional(
      s.lazy(() => connectCampaignsAnswerMachineDetectionConfigSchema),
    ),
  },
  { additionalProperties: s.json() },
);
