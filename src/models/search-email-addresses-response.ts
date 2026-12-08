import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emailAddressMetadataSchema, type EmailAddressMetadata } from "./email-address-metadata.js";

export type SearchEmailAddressesResponse = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** List of email addresses matching SearchFilter and SearchCriteria */
  emailAddresses?: EmailAddressMetadata[];
  /** The total number of email addresses which matched your search query. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchEmailAddressesResponseSchema: Schema<SearchEmailAddressesResponse> =
  s.object<SearchEmailAddressesResponse>(
    {
      nextToken: s.optional(s.string()),
      emailAddresses: s.optional(s.array(s.lazy(() => emailAddressMetadataSchema))),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        nextToken: "NextToken",
        emailAddresses: "EmailAddresses",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
