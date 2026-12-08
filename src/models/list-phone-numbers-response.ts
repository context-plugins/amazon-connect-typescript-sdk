import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { phoneNumberSummarySchema, type PhoneNumberSummary } from "./phone-number-summary.js";

export type ListPhoneNumbersResponse = {
  /** Information about the phone numbers. */
  phoneNumberSummaryList?: PhoneNumberSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPhoneNumbersResponseSchema: Schema<ListPhoneNumbersResponse> =
  s.object<ListPhoneNumbersResponse>(
    {
      phoneNumberSummaryList: s.optional(s.array(s.lazy(() => phoneNumberSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        phoneNumberSummaryList: "PhoneNumberSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
