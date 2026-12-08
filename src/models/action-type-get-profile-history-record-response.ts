import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action type of the profile history record. */
export const ActionTypeGetProfileHistoryRecordResponse = {
  AddedProfileKey: "ADDED_PROFILE_KEY",
  DeletedProfileKey: "DELETED_PROFILE_KEY",
  Created: "CREATED",
  Updated: "UPDATED",
  Ingested: "INGESTED",
  DeletedByCustomer: "DELETED_BY_CUSTOMER",
  Expired: "EXPIRED",
  Merged: "MERGED",
  DeletedByMerge: "DELETED_BY_MERGE",
} as const;
export type ActionTypeGetProfileHistoryRecordResponse =
  | (typeof ActionTypeGetProfileHistoryRecordResponse)[keyof typeof ActionTypeGetProfileHistoryRecordResponse]
  | (string & {});

export const actionTypeGetProfileHistoryRecordResponseSchema: EnumSchema<ActionTypeGetProfileHistoryRecordResponse> =
  s.enumOf<ActionTypeGetProfileHistoryRecordResponse>(ActionTypeGetProfileHistoryRecordResponse);
