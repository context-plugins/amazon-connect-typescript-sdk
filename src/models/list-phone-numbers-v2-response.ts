import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listPhoneNumbersSummarySchema, type ListPhoneNumbersSummary } from "./list-phone-numbers-summary.js";

export type ListPhoneNumbersV2Response = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /**
   * Information about phone numbers that have been claimed to your Connect Customer instances or
   * traffic distribution groups.
   */
  listPhoneNumbersSummaryList?: ListPhoneNumbersSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPhoneNumbersV2ResponseSchema: Schema<ListPhoneNumbersV2Response> =
  s.object<ListPhoneNumbersV2Response>(
    {
      nextToken: s.optional(s.string()),
      listPhoneNumbersSummaryList: s.optional(s.array(s.lazy(() => listPhoneNumbersSummarySchema))),
      _keysMap: {
        nextToken: "NextToken",
        listPhoneNumbersSummaryList: "ListPhoneNumbersSummaryList",
      },
    },
    { additionalProperties: s.json() },
  );
