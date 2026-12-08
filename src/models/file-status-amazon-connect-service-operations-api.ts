import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the attached file. Valid values: PROCESSING | APPROVED | REJECTED | FAILED.
 */
export const FileStatusAmazonConnectServiceOperationsApi = {
  Approved: "APPROVED",
  Rejected: "REJECTED",
  Processing: "PROCESSING",
  Failed: "FAILED",
  Drafting: "DRAFTING",
} as const;
export type FileStatusAmazonConnectServiceOperationsApi =
  | (typeof FileStatusAmazonConnectServiceOperationsApi)[keyof typeof FileStatusAmazonConnectServiceOperationsApi]
  | (string & {});

export const fileStatusAmazonConnectServiceOperationsApiSchema: EnumSchema<FileStatusAmazonConnectServiceOperationsApi> =
  s.enumOf<FileStatusAmazonConnectServiceOperationsApi>(FileStatusAmazonConnectServiceOperationsApi);
