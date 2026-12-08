import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VoiceCallEntryPointParameters = {
  /** The source phone number for the test. */
  sourcePhoneNumber?: string;
  /** The destination phone number for the test. */
  destinationPhoneNumber?: string;
  /** The flow identifier for the test. */
  flowId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const voiceCallEntryPointParametersSchema: Schema<VoiceCallEntryPointParameters> =
  s.object<VoiceCallEntryPointParameters>(
    {
      sourcePhoneNumber: s.optional(s.string()),
      destinationPhoneNumber: s.optional(s.string()),
      flowId: s.optional(s.string()),
      _keysMap: {
        sourcePhoneNumber: "SourcePhoneNumber",
        destinationPhoneNumber: "DestinationPhoneNumber",
        flowId: "FlowId",
      },
    },
    { additionalProperties: s.json() },
  );
