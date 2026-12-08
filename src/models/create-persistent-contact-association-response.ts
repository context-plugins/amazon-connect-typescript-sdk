import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePersistentContactAssociationResponse = {
  /**
   * The contactId from which a persistent chat session is started. This field is populated only for
   * persistent chat.
   */
  continuedFromContactId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPersistentContactAssociationResponseSchema: Schema<CreatePersistentContactAssociationResponse> =
  s.object<CreatePersistentContactAssociationResponse>(
    {
      continuedFromContactId: s.optional(s.string()),
      _keysMap: {
        continuedFromContactId: "ContinuedFromContactId",
      },
    },
    { additionalProperties: s.json() },
  );
