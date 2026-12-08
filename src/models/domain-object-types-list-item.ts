import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainObjectTypesListItem = {
  /** The name that identifies the object type within the domain. */
  objectTypeName: string;
  /** A description explaining the purpose and characteristics of this object type. */
  description?: string;
  /** The timestamp of when the domain object type was created. */
  createdAt?: Date;
  /** The timestamp of when the domain object type was most recently edited. */
  lastUpdatedAt?: Date;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainObjectTypesListItemSchema: Schema<DomainObjectTypesListItem> =
  s.object<DomainObjectTypesListItem>(
    {
      objectTypeName: s.string(),
      description: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        objectTypeName: "ObjectTypeName",
        description: "Description",
        createdAt: "CreatedAt",
        lastUpdatedAt: "LastUpdatedAt",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
