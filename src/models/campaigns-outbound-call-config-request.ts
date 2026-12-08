import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectCampaignsAnswerMachineDetectionConfigSchema,
  type ConnectCampaignsAnswerMachineDetectionConfig,
} from "./connect-campaigns-answer-machine-detection-config.js";

export type CampaignsOutboundCallConfigRequest = {
  connectContactFlowId?: string;
  connectSourcePhoneNumber?: string;
  answerMachineDetectionConfig?: ConnectCampaignsAnswerMachineDetectionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignsOutboundCallConfigRequestSchema: Schema<CampaignsOutboundCallConfigRequest> =
  s.object<CampaignsOutboundCallConfigRequest>(
    {
      connectContactFlowId: s.optional(s.string()),
      connectSourcePhoneNumber: s.optional(s.string()),
      answerMachineDetectionConfig: s.optional(
        s.lazy(() => connectCampaignsAnswerMachineDetectionConfigSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
