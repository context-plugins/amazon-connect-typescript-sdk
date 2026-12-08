import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of entry point. */
export const TypeTestCaseEntryPoint = {
  VoiceCall: "VOICE_CALL",
  Chat: "CHAT",
} as const;
export type TypeTestCaseEntryPoint =
  | (typeof TypeTestCaseEntryPoint)[keyof typeof TypeTestCaseEntryPoint]
  | (string & {});

export const typeTestCaseEntryPointSchema: EnumSchema<TypeTestCaseEntryPoint> =
  s.enumOf<TypeTestCaseEntryPoint>(TypeTestCaseEntryPoint);
