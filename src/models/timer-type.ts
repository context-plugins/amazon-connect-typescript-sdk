import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of timer. IDLE indicates the timer applies for considering a human chat participant as
 * idle. DISCONNECT_NONCUSTOMER indicates the timer applies to automatically disconnecting a chat
 * participant due to idleness.
 */
export const TimerType = {
  Idle: "IDLE",
  DisconnectNoncustomer: "DISCONNECT_NONCUSTOMER",
} as const;
export type TimerType = (typeof TimerType)[keyof typeof TimerType] | (string & {});

export const timerTypeSchema: EnumSchema<TimerType> = s.enumOf<TimerType>(TimerType);
