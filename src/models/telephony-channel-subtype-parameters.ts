import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectCampaignsAnswerMachineDetectionConfigSchema,
  type ConnectCampaignsAnswerMachineDetectionConfig,
} from "./connect-campaigns-answer-machine-detection-config.js";

export type TelephonyChannelSubtypeParameters = {
  destinationPhoneNumber: string;
  attributes: Record<string, string>;
  connectSourcePhoneNumber?: string;
  answerMachineDetectionConfig?: ConnectCampaignsAnswerMachineDetectionConfig;
  ringTimeout?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const telephonyChannelSubtypeParametersSchema: Schema<TelephonyChannelSubtypeParameters> =
  s.object<TelephonyChannelSubtypeParameters>(
    {
      destinationPhoneNumber: s.string(),
      attributes: s.record(s.string(), s.string()),
      connectSourcePhoneNumber: s.optional(s.string()),
      answerMachineDetectionConfig: s.optional(
        s.lazy(() => connectCampaignsAnswerMachineDetectionConfigSchema),
      ),
      ringTimeout: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
