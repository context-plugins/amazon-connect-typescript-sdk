import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  claimedPhoneNumberSummarySchema,
  type ClaimedPhoneNumberSummary,
} from "./claimed-phone-number-summary.js";

export type DescribePhoneNumberResponse = {
  claimedPhoneNumberSummary?: ClaimedPhoneNumberSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePhoneNumberResponseSchema: Schema<DescribePhoneNumberResponse> =
  s.object<DescribePhoneNumberResponse>(
    {
      claimedPhoneNumberSummary: s.optional(s.lazy(() => claimedPhoneNumberSummarySchema)),
      _keysMap: {
        claimedPhoneNumberSummary: "ClaimedPhoneNumberSummary",
      },
    },
    { additionalProperties: s.json() },
  );
