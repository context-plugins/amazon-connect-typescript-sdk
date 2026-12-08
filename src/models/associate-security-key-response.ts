import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateSecurityKeyResponse = {
  /**
   * The existing association identifier that uniquely identifies the resource type and storage
   * config for the given instance ID.
   */
  associationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateSecurityKeyResponseSchema: Schema<AssociateSecurityKeyResponse> =
  s.object<AssociateSecurityKeyResponse>(
    {
      associationId: s.optional(s.string()),
      _keysMap: {
        associationId: "AssociationId",
      },
    },
    { additionalProperties: s.json() },
  );
