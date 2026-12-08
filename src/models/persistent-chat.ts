import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rehydrationTypeSchema, type RehydrationType } from "./rehydration-type.js";

export type PersistentChat = {
  /**
   * The contactId that is used for rehydration depends on the rehydration type. RehydrationType is
   * required for persistent chat. ENTIRE_PAST_SESSION: Rehydrates a chat from the most recently
   * terminated past chat contact of the specified past ended chat session. To use this type,
   * provide the initialContactId of the past ended chat session in the sourceContactId field. In
   * this type, Connect Customer determines the most recent chat contact on the specified chat
   * session that has ended, and uses it to start a persistent chat. FROM_SEGMENT: Rehydrates a chat
   * from the past chat contact that is specified
   */
  rehydrationType?: RehydrationType;
  /** The contactId from which a persistent chat session must be started. */
  sourceContactId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const persistentChatSchema: Schema<PersistentChat> = s.object<PersistentChat>(
  {
    rehydrationType: s.optional(s.lazy(() => rehydrationTypeSchema)),
    sourceContactId: s.optional(s.string()),
    _keysMap: {
      rehydrationType: "RehydrationType",
      sourceContactId: "SourceContactId",
    },
  },
  { additionalProperties: s.json() },
);
