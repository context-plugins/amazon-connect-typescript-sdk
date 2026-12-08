import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availableNumberSummarySchema, type AvailableNumberSummary } from "./available-number-summary.js";

export type SearchAvailablePhoneNumbersResponse = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /**
   * A list of available phone numbers that you can claim to your Connect Customer instance or
   * traffic distribution group.
   */
  availableNumbersList?: AvailableNumberSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchAvailablePhoneNumbersResponseSchema: Schema<SearchAvailablePhoneNumbersResponse> =
  s.object<SearchAvailablePhoneNumbersResponse>(
    {
      nextToken: s.optional(s.string()),
      availableNumbersList: s.optional(s.array(s.lazy(() => availableNumberSummarySchema))),
      _keysMap: {
        nextToken: "NextToken",
        availableNumbersList: "AvailableNumbersList",
      },
    },
    { additionalProperties: s.json() },
  );
