import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emailAddressSummarySchema, type EmailAddressSummary } from "./email-address-summary.js";

export type ListQueueEmailAddressesResponse = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /**
   * List of email address summary information for all email addresses associated with the queue.
   * Each item contains the email address identifier, ARN, and configuration details.
   */
  emailAddressMetadataList?: EmailAddressSummary[];
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listQueueEmailAddressesResponseSchema: Schema<ListQueueEmailAddressesResponse> =
  s.object<ListQueueEmailAddressesResponse>(
    {
      nextToken: s.optional(s.string()),
      emailAddressMetadataList: s.optional(s.array(s.lazy(() => emailAddressSummarySchema))),
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      _keysMap: {
        nextToken: "NextToken",
        emailAddressMetadataList: "EmailAddressMetadataList",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedRegion: "LastModifiedRegion",
      },
    },
    { additionalProperties: s.json() },
  );
