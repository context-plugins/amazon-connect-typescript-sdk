import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainObjectTypeFieldSchema, type DomainObjectTypeField } from "./domain-object-type-field.js";

export type PutDomainObjectTypeResponse = {
  /** The unique name of the domain object type. */
  objectTypeName?: string;
  /** The description of the domain object type. */
  description?: string;
  /** The customer provided KMS key used to encrypt this type of domain object. */
  encryptionKey?: string;
  /** A map of field names to their corresponding domain object type field definitions. */
  fields?: Record<string, DomainObjectTypeField>;
  /** The timestamp of when the domain object type was created. */
  createdAt?: Date;
  /** The timestamp of when the domain object type was most recently edited. */
  lastUpdatedAt?: Date;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putDomainObjectTypeResponseSchema: Schema<PutDomainObjectTypeResponse> =
  s.object<PutDomainObjectTypeResponse>(
    {
      objectTypeName: s.optional(s.string()),
      description: s.optional(s.string()),
      encryptionKey: s.optional(s.string()),
      fields: s.optional(
        s.record(
          s.string(),
          s.lazy(() => domainObjectTypeFieldSchema),
        ),
      ),
      createdAt: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        objectTypeName: "ObjectTypeName",
        description: "Description",
        encryptionKey: "EncryptionKey",
        fields: "Fields",
        createdAt: "CreatedAt",
        lastUpdatedAt: "LastUpdatedAt",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
