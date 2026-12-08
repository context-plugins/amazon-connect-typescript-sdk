import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the upload job. */
export const StatusUploadJobItem = {
  Created: "CREATED",
  InProgress: "IN_PROGRESS",
  PartiallySucceeded: "PARTIALLY_SUCCEEDED",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Stopped: "STOPPED",
} as const;
export type StatusUploadJobItem =
  | (typeof StatusUploadJobItem)[keyof typeof StatusUploadJobItem]
  | (string & {});

export const statusUploadJobItemSchema: EnumSchema<StatusUploadJobItem> =
  s.enumOf<StatusUploadJobItem>(StatusUploadJobItem);
