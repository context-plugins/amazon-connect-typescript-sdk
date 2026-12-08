import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The contactId chosen for rehydration depends on the type chosen. ENTIRE_PAST_SESSION: Rehydrates
 * a chat from the most recently terminated past chat contact of the specified past ended chat
 * session. To use this type, provide the initialContactId of the past ended chat session in the
 * sourceContactId field. In this type, Connect Customer determines what the most recent chat
 * contact on the past ended chat session and uses it to start a persistent chat. FROM_SEGMENT:
 * Rehydrates a chat from the specified past chat contact provided in the sourceContactId field. The
 * actual contactId used for rehydrati
 */
export const RehydrationTypeContactPersistentContactAssociationRequest = {
  EntirePastSession: "ENTIRE_PAST_SESSION",
  FromSegment: "FROM_SEGMENT",
} as const;
export type RehydrationTypeContactPersistentContactAssociationRequest =
  | (typeof RehydrationTypeContactPersistentContactAssociationRequest)[keyof typeof RehydrationTypeContactPersistentContactAssociationRequest]
  | (string & {});

export const rehydrationTypeContactPersistentContactAssociationRequestSchema: EnumSchema<RehydrationTypeContactPersistentContactAssociationRequest> =
  s.enumOf<RehydrationTypeContactPersistentContactAssociationRequest>(
    RehydrationTypeContactPersistentContactAssociationRequest,
  );
