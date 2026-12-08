import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rehydrationTypeContactPersistentContactAssociationRequestSchema,
  type RehydrationTypeContactPersistentContactAssociationRequest,
} from "./rehydration-type-contact-persistent-contact-association-request.js";

export type ContactPersistentContactAssociationRequest = {
  /**
   * The contactId chosen for rehydration depends on the type chosen. ENTIRE_PAST_SESSION:
   * Rehydrates a chat from the most recently terminated past chat contact of the specified past
   * ended chat session. To use this type, provide the initialContactId of the past ended chat
   * session in the sourceContactId field. In this type, Connect Customer determines what the most
   * recent chat contact on the past ended chat session and uses it to start a persistent chat.
   * FROM_SEGMENT: Rehydrates a chat from the specified past chat contact provided in the
   * sourceContactId field. The actual contactId used for rehydrati
   */
  rehydrationType: RehydrationTypeContactPersistentContactAssociationRequest;
  /** The contactId from which a persistent chat session must be started. */
  sourceContactId: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactPersistentContactAssociationRequestSchema: Schema<ContactPersistentContactAssociationRequest> =
  s.object<ContactPersistentContactAssociationRequest>(
    {
      rehydrationType: rehydrationTypeContactPersistentContactAssociationRequestSchema,
      sourceContactId: s.string(),
      clientToken: s.optional(s.string()),
      _keysMap: {
        rehydrationType: "RehydrationType",
        sourceContactId: "SourceContactId",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
