import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates how an outbound campaign call is actually disposed if the contact is connected to
 * Connect Customer.
 */
export const AnsweringMachineDetectionStatus = {
  Answered: "ANSWERED",
  Undetected: "UNDETECTED",
  Error: "ERROR",
  HumanAnswered: "HUMAN_ANSWERED",
  SitToneDetected: "SIT_TONE_DETECTED",
  SitToneBusy: "SIT_TONE_BUSY",
  SitToneInvalidNumber: "SIT_TONE_INVALID_NUMBER",
  FaxMachineDetected: "FAX_MACHINE_DETECTED",
  VoicemailBeep: "VOICEMAIL_BEEP",
  VoicemailNoBeep: "VOICEMAIL_NO_BEEP",
  AmdUnresolved: "AMD_UNRESOLVED",
  AmdUnanswered: "AMD_UNANSWERED",
  AmdError: "AMD_ERROR",
  AmdNotApplicable: "AMD_NOT_APPLICABLE",
} as const;
export type AnsweringMachineDetectionStatus =
  | (typeof AnsweringMachineDetectionStatus)[keyof typeof AnsweringMachineDetectionStatus]
  | (string & {});

export const answeringMachineDetectionStatusSchema: EnumSchema<AnsweringMachineDetectionStatus> =
  s.enumOf<AnsweringMachineDetectionStatus>(AnsweringMachineDetectionStatus);
