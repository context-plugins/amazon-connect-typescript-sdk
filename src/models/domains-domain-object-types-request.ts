import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainObjectTypeFieldSchema, type DomainObjectTypeField } from "./domain-object-type-field.js";

export type DomainsDomainObjectTypesRequest = {
  /** The description of the domain object type. */
  description?: string;
  /** The customer provided KMS key used to encrypt this type of domain object. */
  encryptionKey?: string;
  /** A map of field names to their corresponding domain object type field definitions. */
  fields: Record<string, DomainObjectTypeField>;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsDomainObjectTypesRequestSchema: Schema<DomainsDomainObjectTypesRequest> =
  s.object<DomainsDomainObjectTypesRequest>(
    {
      description: s.optional(s.string()),
      encryptionKey: s.optional(s.string()),
      fields: s.record(
        s.string(),
        s.lazy(() => domainObjectTypeFieldSchema),
      ),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        description: "Description",
        encryptionKey: "EncryptionKey",
        fields: "Fields",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
