import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listDomainItemSchema, type ListDomainItem } from "./list-domain-item.js";

export type ProfileListDomainsResponse = {
  /** The list of ListDomains instances. */
  items?: ListDomainItem[];
  /** The pagination token from the previous ListDomains API call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileListDomainsResponseSchema: Schema<ProfileListDomainsResponse> =
  s.object<ProfileListDomainsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => listDomainItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
