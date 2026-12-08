import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  domainObjectTypesListItemSchema,
  type DomainObjectTypesListItem,
} from "./domain-object-types-list-item.js";

export type ListDomainObjectTypesResponse = {
  /** The list of domain object types. */
  items?: DomainObjectTypesListItem[];
  /** The pagination token from the previous call to ListDomainObjectTypes. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDomainObjectTypesResponseSchema: Schema<ListDomainObjectTypesResponse> =
  s.object<ListDomainObjectTypesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => domainObjectTypesListItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
