import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityKey = {
  /**
   * The existing association identifier that uniquely identifies the resource type and storage
   * config for the given instance ID.
   */
  associationId?: string;
  /** The key of the security key. */
  key?: string;
  /** When the security key was created. */
  creationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityKeySchema: Schema<SecurityKey> = s.object<SecurityKey>(
  {
    associationId: s.optional(s.string()),
    key: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    _keysMap: {
      associationId: "AssociationId",
      key: "Key",
      creationTime: "CreationTime",
    },
  },
  { additionalProperties: s.json() },
);
