import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListDomainItem = {
  /** The unique name of the domain. */
  domainName: string;
  /** The timestamp of when the domain was created. */
  createdAt: Date;
  /** The timestamp of when the domain was most recently edited. */
  lastUpdatedAt: Date;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDomainItemSchema: Schema<ListDomainItem> = s.object<ListDomainItem>(
  {
    domainName: s.string(),
    createdAt: s.dateTime(),
    lastUpdatedAt: s.dateTime(),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      domainName: "DomainName",
      createdAt: "CreatedAt",
      lastUpdatedAt: "LastUpdatedAt",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
