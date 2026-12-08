import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The timer action. Currently only one value is allowed: Unset. It deletes a timer. */
export const ParticipantTimerAction = {
  Unset: "Unset",
} as const;
export type ParticipantTimerAction =
  | (typeof ParticipantTimerAction)[keyof typeof ParticipantTimerAction]
  | (string & {});

export const participantTimerActionSchema: EnumSchema<ParticipantTimerAction> =
  s.enumOf<ParticipantTimerAction>(ParticipantTimerAction);
