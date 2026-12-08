import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The contactId that is used for rehydration depends on the rehydration type. RehydrationType is
 * required for persistent chat. ENTIRE_PAST_SESSION: Rehydrates a chat from the most recently
 * terminated past chat contact of the specified past ended chat session. To use this type, provide
 * the initialContactId of the past ended chat session in the sourceContactId field. In this type,
 * Connect Customer determines the most recent chat contact on the specified chat session that has
 * ended, and uses it to start a persistent chat. FROM_SEGMENT: Rehydrates a chat from the past chat
 * contact that is specified
 */
export const RehydrationType = {
  EntirePastSession: "ENTIRE_PAST_SESSION",
  FromSegment: "FROM_SEGMENT",
} as const;
export type RehydrationType = (typeof RehydrationType)[keyof typeof RehydrationType] | (string & {});

export const rehydrationTypeSchema: EnumSchema<RehydrationType> = s.enumOf<RehydrationType>(RehydrationType);
