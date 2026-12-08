import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  chatEntryPointParametersSchema,
  type ChatEntryPointParameters,
} from "./chat-entry-point-parameters.js";
import { typeTestCaseEntryPointSchema, type TypeTestCaseEntryPoint } from "./type-test-case-entry-point.js";
import {
  voiceCallEntryPointParametersSchema,
  type VoiceCallEntryPointParameters,
} from "./voice-call-entry-point-parameters.js";

export type TestCaseEntryPoint = {
  /** The type of entry point. */
  type?: TypeTestCaseEntryPoint;
  voiceCallEntryPointParameters?: VoiceCallEntryPointParameters;
  chatEntryPointParameters?: ChatEntryPointParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testCaseEntryPointSchema: Schema<TestCaseEntryPoint> = s.object<TestCaseEntryPoint>(
  {
    type: s.optional(s.lazy(() => typeTestCaseEntryPointSchema)),
    voiceCallEntryPointParameters: s.optional(s.lazy(() => voiceCallEntryPointParametersSchema)),
    chatEntryPointParameters: s.optional(s.lazy(() => chatEntryPointParametersSchema)),
    _keysMap: {
      type: "Type",
      voiceCallEntryPointParameters: "VoiceCallEntryPointParameters",
      chatEntryPointParameters: "ChatEntryPointParameters",
    },
  },
  { additionalProperties: s.json() },
);
