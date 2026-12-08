import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  associatedContactSummarySchema,
  type AssociatedContactSummary,
} from "./associated-contact-summary.js";

export type ListAssociatedContactsResponse = {
  /**
   * List of the contact summary for all the contacts in contact tree associated with unique
   * identifier.
   */
  contactSummaryList?: AssociatedContactSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssociatedContactsResponseSchema: Schema<ListAssociatedContactsResponse> =
  s.object<ListAssociatedContactsResponse>(
    {
      contactSummaryList: s.optional(s.array(s.lazy(() => associatedContactSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        contactSummaryList: "ContactSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
