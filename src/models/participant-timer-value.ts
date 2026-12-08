import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { participantTimerActionSchema, type ParticipantTimerAction } from "./participant-timer-action.js";

/** Exactly one member is set. */
export type ParticipantTimerValue = {
  /** The timer action. Currently only one value is allowed: Unset. It deletes a timer. */
  participantTimerAction?: ParticipantTimerAction;
  /** The duration of a timer, in minutes. */
  participantTimerDurationInMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantTimerValueSchema: Schema<ParticipantTimerValue> = s.object<ParticipantTimerValue>(
  {
    participantTimerAction: s.optional(s.lazy(() => participantTimerActionSchema)),
    participantTimerDurationInMinutes: s.optional(s.int()),
    _keysMap: {
      participantTimerAction: "ParticipantTimerAction",
      participantTimerDurationInMinutes: "ParticipantTimerDurationInMinutes",
    },
  },
  { additionalProperties: s.json() },
);
