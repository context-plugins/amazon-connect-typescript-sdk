import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status. */
export const StatusAmazonConnectServicePhoneNumberApi = {
  Claimed: "CLAIMED",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
} as const;
export type StatusAmazonConnectServicePhoneNumberApi =
  | (typeof StatusAmazonConnectServicePhoneNumberApi)[keyof typeof StatusAmazonConnectServicePhoneNumberApi]
  | (string & {});

export const statusAmazonConnectServicePhoneNumberApiSchema: EnumSchema<StatusAmazonConnectServicePhoneNumberApi> =
  s.enumOf<StatusAmazonConnectServicePhoneNumberApi>(StatusAmazonConnectServicePhoneNumberApi);
