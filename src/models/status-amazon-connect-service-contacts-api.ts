import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the attachment reference type. */
export const StatusAmazonConnectServiceContactsApi = {
  Available: "AVAILABLE",
  Deleted: "DELETED",
  Approved: "APPROVED",
  Rejected: "REJECTED",
  Processing: "PROCESSING",
  Failed: "FAILED",
  Drafting: "DRAFTING",
} as const;
export type StatusAmazonConnectServiceContactsApi =
  | (typeof StatusAmazonConnectServiceContactsApi)[keyof typeof StatusAmazonConnectServiceContactsApi]
  | (string & {});

export const statusAmazonConnectServiceContactsApiSchema: EnumSchema<StatusAmazonConnectServiceContactsApi> =
  s.enumOf<StatusAmazonConnectServiceContactsApi>(StatusAmazonConnectServiceContactsApi);
